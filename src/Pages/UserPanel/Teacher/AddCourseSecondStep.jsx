import axios from 'axios'
import React, { useState } from 'react'
import { useFormik } from 'formik'
import Cookies from 'js-cookie'
import * as Yup from 'yup'
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

import RightArrowIcon from '../../../assets/Icons/Menu-Arrow-Black.svg'
import XIcon from '../../../assets/Icons/X-Icon.svg'

export default function AddCourseSecondStep(props) {

    const [courseNameAndUUid, setCourseNameAndUUid] = useState(props.resFirstStep)
    const [chapterCount, setChapterCount] = useState(1)

    // close modal
    const handleCloseModal = (courseUUID) => {
        props.setIsShowModal(false)
        addSeasonFormik.resetForm()
        handleDeleteCourse(courseUUID)
        props.setStep('step1')
    }
    // previous step
    const handlePreviousStep = async (courseUUID) => {
        await handleDeleteCourse(courseUUID)
        props.setStep('step1')
    }

    const handleDeleteCourse = async (courseUUID) => {
        try {
            const token = Cookies.get('user_data')
            const res = await axios.delete(`https://api.nalingo.com/api/courses/${courseUUID}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
        } catch (err) {
            alert(err.response?.data)
        }
    }

    // add chapter
    const handleAddSeason = () => {
        setChapterCount(chapterCount + 1)
        addSeasonFormik.setFieldValue('chapters', [...addSeasonFormik.values.chapters, { chapterName: '' }])
    }

    // send recorded course to backend
    const addSeasonFormik = useFormik({
        initialValues: {
            chapters: [{
                chapterName: ''
            }]
        },

        validationSchema: Yup.object({
            chapters: Yup.array().of(
                Yup.object().shape({
                    chapterName: Yup.string().required('نام فصل الزامی است'),
                })
            )
        }),

        onSubmit: values => {
            const token = Cookies.get("user_data")
            const response = []
            for (let ch of values.chapters) {
                const chapter = { courseUUID: courseNameAndUUid[1], chapterName: ch.chapterName }
                axios.post('https://api.nalingo.com/api/chapters', chapter, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                }).then(res => {
                    response.push({ chapterUUID: res.data.chapter.chapterUUID, chapterName: res.data.chapter.chapterName, episodes: [] })
                    props.setStep('step3')
                }).catch(err => {
                    alert(err.response.data)
                })
            }
            alert('فصل ها با موفقیت ایجاد شدند')
            props.setResSecondStep(response)
        }
    })

    // send online course information to backend
    const informationOnlineCourseFormik = useFormik({
        initialValues: {
            classType: 'group',
            totalSessions: '',
            sessionsStartTime: '',
            sessionDays: [],
            startDate: null,
            maxStudents: '',
        },

        validationSchema: Yup.object({
            totalSessions: Yup.number()
                .typeError("تعداد جلسات باید عدد باشد")
                .min(1, "حداقل 1 جلسه")
                .required("تعداد جلسات الزامی است"),
            sessionsStartTime: Yup.string().required("زمان شروع جلسات الزامی است"),
            sessionDays: Yup.array()
                .min(1, "حداقل یک روز را انتخاب کنید")
                .required("انتخاب روز برگزاری الزامی است"),
            startDate: Yup.string()
                .required("تاریخ شروع الزامی است"),
            maxStudents: Yup.number()
                .when('classType', {
                    is: 'private',
                    then: schema => schema.strip(),
                    otherwise: schema =>
                        schema.required("ظرفیت کلاس الزامی است")
                            .min(1, "حداقل 1 نفر")
                            .typeError("ظرفیت کلاس باید عدد باشد"),
                })
        }),

        onSubmit: async values => {
            const dataToSend = { ...values, courseUUID: props.resFirstStep[1] }
            if (dataToSend.classType === 'private') {
                dataToSend.maxStudents = 1
            }

            try {
                const token = Cookies.get('user_data')
                const res = await axios.post('https://api.nalingo.com/api/class', dataToSend, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })

                alert(res?.data?.message)
                props.setIsShowModal(false)
                informationOnlineCourseFormik.resetForm()
                props.setIsSuccess(true)
                props.setStep('step1')
            } catch (err) {
                alert(err.response?.data?.message)
            }
        }
    })

    return (
        <>
            <form onSubmit={props.resFirstStep[2] === 'offline'
                ? addSeasonFormik.handleSubmit
                : informationOnlineCourseFormik.handleSubmit}>

                {props.resFirstStep[2] === 'offline' && (
                    <>
                        <div className='flex justify-end gap-x-12'>
                            <h2 className='text-2xl'>اطلاعات فصل </h2>
                            <small>دوره : {props.resFirstStep[0]}</small>
                        </div>
                        <section className='py-6'>
                            {addSeasonFormik.values.chapters.map((chapter, index) => (
                                <div>
                                    <div key={index} className='flex items-center gap-x-4 mt-2'>
                                        <label htmlFor="">نام فصل {index + 1} :</label>
                                        <input
                                            className='rounded-[30px] outline-none px-4 shadow-lg'
                                            type="text"
                                            name={`chapters[${index}].chapterName`}
                                            value={chapter.chapterName}
                                            onChange={addSeasonFormik.handleChange}
                                        />
                                        {index === 0 && <button type='button' className='bg-orange rounded-[30px] py-1 px-6' onClick={handleAddSeason}>فصل جدید</button>}
                                        {index !== 0 && <button type='button' className='bg-red rounded-[30px] py-1 px-4' onClick={() => {
                                            setChapterCount(chapterCount - 1)
                                            const updateChapters = addSeasonFormik.values.chapters.filter((ch, i) => i !== index)
                                            addSeasonFormik.setFieldValue('chapters', updateChapters)
                                        }}>حذف فصل</button>}
                                    </div>
                                    {addSeasonFormik.touched.chapters?.[index]?.chapterName && addSeasonFormik.errors.chapters?.[index]?.chapterName ? (
                                        <small className='text-red text-base'>{addSeasonFormik.errors.chapters[index].chapterName}</small>
                                    ) : null}
                                </div>

                            ))}
                        </section>
                    </>

                )}
                {props.resFirstStep[2] === 'online' && (
                    <>
                        <h2 className='text-2xl text-center'>اطلاعات دوره {props.resFirstStep[0]}</h2>
                        <div className='flex items-center justify-evenly mt-4'>
                            <div>
                                <span>نوع کلاس :</span>
                                <select
                                    className='outline-none rounded-[30px] text-center w-24'
                                    name="classType"
                                    value={informationOnlineCourseFormik.values.classType}
                                    onChange={informationOnlineCourseFormik.handleChange}


                                >
                                    <option value="group">گروهی</option>
                                    <option value="private">خصوصی</option>
                                </select>
                            </div>
                            <div>
                                <div>
                                    <label htmlFor="totalSessions">تعدادجلسات :</label>
                                    <input
                                        type="number"
                                        id='totalSessions'
                                        name='totalSessions'
                                        className='w-24 rounded-[30px] outline-none px-4'
                                        value={informationOnlineCourseFormik.values.totalSessions}
                                        onChange={informationOnlineCourseFormik.handleChange}
                                    />
                                </div>
                                {informationOnlineCourseFormik.touched.totalSessions && informationOnlineCourseFormik.errors.totalSessions && (
                                    <small className='text-red font-thin'>{informationOnlineCourseFormik.errors.totalSessions}</small>
                                )}
                            </div>
                            {informationOnlineCourseFormik.values.classType === 'group' && (
                                <div>
                                    <div>
                                        <label htmlFor="maxStudents">ظرفیت :</label>
                                        <input
                                            type="number"
                                            id="maxStudents"
                                            name="maxStudents"
                                            className="w-24 rounded-[30px] outline-none px-4"
                                            value={informationOnlineCourseFormik.values.maxStudents ?? ''} // 👈 اینجا همیشه مقدار بده
                                            onChange={informationOnlineCourseFormik.handleChange}
                                        />

                                    </div>
                                    {informationOnlineCourseFormik.touched.maxStudents && informationOnlineCourseFormik.errors.maxStudents && (
                                        <small className='text-red font-thin'>{informationOnlineCourseFormik.errors.maxStudents}</small>
                                    )}
                                </div>
                            )}
                        </div>
                        <div className="mt-6">
                            <div className="space-y-2">
                                <p className="font-bold text-lg">ایام برگزاری کلاس :</p>
                                <div className="flex flex-wrap justify-evenly gap-y-2">
                                    {[
                                        { id: "saturday", label: "شنبه", value: "saturday" },
                                        { id: "sunday", label: "یکشنبه", value: "sunday" },
                                        { id: "monday", label: "دوشنبه", value: "monday" },
                                        { id: "tuesday", label: "سه‌شنبه", value: "tuesday" },
                                        { id: "wednesday", label: "چهارشنبه", value: "wednesday" },
                                        { id: "thursday", label: "پنج‌شنبه", value: "thursday" },
                                        { id: "friday", label: "جمعه", value: "friday" },
                                    ].map((day) => (
                                        <div key={day.id} className="flex items-center gap-2">
                                            <label htmlFor={day.id} className="text-base">{day.label}</label>
                                            <input
                                                type="checkbox"
                                                id={day.id}
                                                name="sessionDays"
                                                value={day.value}
                                                onChange={informationOnlineCourseFormik.handleChange}
                                                checked={informationOnlineCourseFormik.values.sessionDays.includes(day.value)}
                                                className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                                            />
                                        </div>
                                    ))}
                                </div>
                                {informationOnlineCourseFormik.touched.sessionDays && informationOnlineCourseFormik.errors.sessionDays && (
                                    <small className='text-red font-thin'>{informationOnlineCourseFormik.errors.sessionDays}</small>
                                )}
                            </div>
                        </div>
                        <div className='mt-4'>
                            <span>تاریخ شروع :</span>
                            <DatePicker
                                value={informationOnlineCourseFormik.values.startDate}
                                onChange={(date) => {
                                    const formattedDate = date?.toDate?.().toLocaleDateString('fa-IR-u-nu-latn').replace(/\//g, "-");
                                    informationOnlineCourseFormik.setFieldValue("startDate", formattedDate);
                                }}
                                calendar={persian}
                                locale={persian_fa}
                                calendarPosition="bottom-center"
                                placeholder="تاریخ شروع"
                                className="bg-white rounded-[30px] w-44 shadow-xl p-2 text-base"
                                style={{ width: '11rem' }}
                            />


                            {informationOnlineCourseFormik.touched.startDate && informationOnlineCourseFormik.errors.startDate && (
                                <small className='text-red font-thin'>{informationOnlineCourseFormik.errors.startDate}</small>
                            )}
                        </div>

                        <div>
                            <div className='mt-6 mb-4'>
                                <label htmlFor="sessionsStartTime">ساعت برگزاری :</label>
                                <input
                                    type="time"
                                    id='sessionsStartTime'
                                    name='sessionsStartTime'
                                    className='rounded-[30px] px-2 outline-none'
                                    value={informationOnlineCourseFormik.values.sessionsStartTime}
                                    onChange={informationOnlineCourseFormik.handleChange}
                                />
                            </div>
                            {informationOnlineCourseFormik.touched.sessionsStartTime && informationOnlineCourseFormik.errors.sessionsStartTime && (
                                <small className='text-red font-thin'>{informationOnlineCourseFormik.errors.sessionsStartTime}</small>
                            )}
                        </div>
                    </>
                )}
                <hr />
                <div>
                    <div className='flex items-center gap-x-2 justify-center'>
                        <button type='submit' className='flex items-center gap-x-2 bg-orange rounded-[30px] py-2 px-4 mt-4'>
                            <img src={RightArrowIcon} alt="arrow" />
                            صفحه بعد
                        </button>
                        <button type='button' className='flex items-center gap-x-2 bg-orange rounded-[30px] py-2 px-4 mt-4' onClick={() => handlePreviousStep(props.resFirstStep[1])}>
                            صفحه قبل
                            <img className='rotate-180' src={RightArrowIcon} alt="arrow" />
                        </button>
                    </div>
                    <button type='button' className='flex items-center gap-x-1 mx-auto bg-red rounded-[30px] py-2 px-3 mt-1' onClick={() => handleCloseModal(props.resFirstStep[1])}>
                        بازگشت
                        <img className='w-4 h-4' src={XIcon} alt="return" />
                    </button>

                </div>
            </form >
        </>
    )
}
