import React, { useEffect, useRef, useState } from 'react'
import Cookies from 'js-cookie'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'

import PlayIcon from '../../../assets/Icons/Play-Teaser-Icon.svg'
import UploadIcon from '../../../assets/Icons/UploadIcon.svg'
import RightArrowIcon from '../../../assets/Icons/Menu-Arrow-Black.svg'
import XIcon from '../../../assets/Icons/X-Icon.svg'
import AddCourseSecondStep from './AddCourseSecondStep'
import AddCourseThirdStep from './AddCourseThirdStep'
import Loader from '../../../Components/NotifLoader'
import NotifLoader from '../../../Components/NotifLoader'

export default function TeacherCourses() {

    const [isSuccess, setIsSuccess] = useState(false)
    const [teacherCourses, setTeacherCourses] = useState([])
    const [isShowModal, setIsShowModal] = useState(false)
    const [step, setStep] = useState('step1')
    const [isShowVideo, setIsShowVideo] = useState(false)
    const [video, setVideo] = useState('')
    const [message, setMessage] = useState('')
    const [resFirstStep, setrResFirstStep] = useState([])
    const [resSecondStep, setResSecondStep] = useState([])
    const [loading, setLoading] = useState(false)
    const fileInputRef = useRef()

    useEffect(() => {
        handleGetData()
    }, [])

    useEffect(() => {
        if (isSuccess) {
            handleGetData()
            createCourseFormik.resetForm()
            setIsSuccess(false)
            handleDeleteTeaser()
        }

    }, [isSuccess])

    const handleGetData = () => {
        const token = Cookies.get('user_data')
        axios.get('https://api.nalingo.com/api/teachers/courses', {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }).then(res => {
            setTeacherCourses(res.data.courses)
        }).catch(err => {
            alert(err.response)
        })
    }

    const handleCloseModal = () => {
        createCourseFormik.resetForm()
        handleDeleteTeaser()
        setIsShowModal(false)
    }

    const handleDeleteTeaser = () => {
        setVideo('')
        createCourseFormik.setFieldValue("coursePreview", '')
        if (fileInputRef.current) {
            fileInputRef.current.value = null
        }
    }

    const createCourseFormik = useFormik({
        initialValues: {
            courseName: '',
            price: '',
            description: '',
            coursePreview: null,
            language: 'english',
            skillType: 'fullSkill',
            level: 'a1',
            courseType: 'offline'
        },

        validationSchema: Yup.object({
            courseName: Yup.string()
                .min(3, "نام دوره حداقل باید سه کاراکتر باشد")
                .required('نام دوره الزامی است'),
            price: Yup.number()
                .required('قیمت الزامی است'),
            description: Yup.string()
                .required("توضیحات الزامی است"),
            coursePreview: Yup
                .mixed()
                .required('آپلود فایل الزامی است')
                .test(
                    'fileExists',
                    'فایلی انتخاب نشده است',
                    value => value && value instanceof File
                ),
        }),

        onSubmit: async values => {
            try {
                setLoading(true)
                const formData = new FormData()
                formData.append("courseName", values.courseName)
                formData.append("price", values.price)
                formData.append("description", values.description)
                formData.append("coursePreview", values.coursePreview)
                formData.append("language", values.language)
                formData.append("skillType", values.skillType)
                formData.append("level", values.level)
                formData.append("courseType", values.courseType)

                const token = Cookies.get('user_data')
                const res = await axios.post('https://api.nalingo.com/api/courses', formData, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'multipart/form-data'
                    }
                })
                setrResFirstStep([res.data.course.courseName, res.data.course.courseUUID, res.data.course.courseType])
                setMessage(res.data.message)
                setLoading(false)
                setStep('step2')
            } catch (err) {
                setLoading(false)
                alert(err?.response?.data?.message)
                handleCloseModal()
            }
        }
    })



    return (
        <>
            <div className='font-normal text-2xl'>

                <div className='flex items-center justify-between mb-4'>
                    <h1>دوره های من</h1>
                    <button type='button' className='bg-orange rounded-[30px] py-2 px-6 font-normal text-lg mt-4' onClick={() => setIsShowModal(true)}>ایجاد دوره جدید</button>
                </div>
                <hr />
                <h2 className='mt-4'>تمام دوره ها</h2>
                <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100 mt-4">
                    <table className="table border-separate border-spacing-x-20 border-spacing-y-4">
                        {/* head */}
                        <thead>
                            <tr className='bordered font-normal text-2xl'>
                                <th className='text-start '>نام دوره</th>
                                <th className='text-start '>توضیحات</th>
                                <th className='text-start '>قیمت</th>
                                <th className=''>تیزر</th>
                                {/* <th className=''>تغییر</th> */}
                            </tr>
                        </thead>
                        <tbody>
                            {/* row 1 */}
                            {teacherCourses.map((course, index) => (
                                <tr key={index} className='border'>
                                    <td>{course.courseName}</td>
                                    <td>{course.description}</td>
                                    <td>{course.price}</td>
                                    <td className='text-center'>
                                        <video className='rounded-[15px] w-64 min-w-44' controls></video>
                                    </td>
                                    {/* <td className='text-center'>
                                        <button type='button' className='bg-orange rounded-[30px] py-1 px-8 font-normal text-lg mt-4' >تغییر</button>
                                    </td> */}
                                </tr>

                            ))}
                        </tbody>
                    </table>
                </div>
                <div className={`${isShowModal ? 'block' : 'hidden'} fixed z-10 bg-black inset-0 opacity-95`}></div>

                {/* modal */}
                <section className={`${isShowModal ? 'block' : 'hidden'} fixed z-20 bg-panel-menu text-black font-normal text-xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[30px] pt-4 pb-16 px-8 lg:w-[55%]`}>

                    { /* first step */
                        step === 'step1' && (

                            <form className='space-y-8' onSubmit={createCourseFormik.handleSubmit}>
                                <h2 className='text-center'>ایجاد دوره جدید</h2>
                                <div className='flex items-center justify-between'>
                                    <div>
                                        <div className='flex items-center'>
                                            <label htmlFor="courseName">نام دوره :</label>
                                            <input
                                                className='rounded-[30px] w-[75%] outline-none px-4 py-2 shadow-lg'
                                                name='courseName'
                                                id='courseName'
                                                type="text"
                                                value={createCourseFormik.values.courseName}
                                                onChange={createCourseFormik.handleChange}
                                            />
                                        </div>
                                        {createCourseFormik.touched.courseName && createCourseFormik.errors.courseName && (
                                            <small className='text-red font-bold'>{createCourseFormik.errors.courseName}</small>
                                        )}
                                    </div>
                                    <div>
                                        <div className='flex items-center'>
                                            <label htmlFor="price">قیمت دوره (تومان) :</label>
                                            <input
                                                className='rounded-[30px] w-[60%] outline-none px-4 py-2 shadow-lg'
                                                name='price'
                                                id='price'
                                                type="number"
                                                min={0}
                                                value={createCourseFormik.values.price}
                                                onChange={createCourseFormik.handleChange}
                                                onKeyDown={e => {
                                                    if (['e', 'E', '+', '-'].includes(e.key)) {
                                                        e.preventDefault()
                                                    }
                                                }}
                                            />
                                        </div>
                                        {createCourseFormik.touched.price && createCourseFormik.errors.price && (
                                            <small className='text-red font-bold'>{createCourseFormik.errors.price}</small>
                                        )}
                                    </div>

                                </div>
                                <div className='flex justify-between'>
                                    <div>
                                        <div className='flex'>
                                            <label htmlFor="description">توضیحات :</label>
                                            <textarea
                                                className='rounded-[30px] w-full max-w-[75%] outline-none px-4 py-2 shadow-lg resize-none'
                                                name='description'
                                                id='description'
                                                rows={4}
                                                maxLength={150}
                                                placeholder='محدودیت حروف 150 '
                                                value={createCourseFormik.values.description}
                                                onChange={createCourseFormik.handleChange}
                                            />
                                        </div>
                                        {createCourseFormik.touched.description && createCourseFormik.errors.description && (
                                            <small className='text-red font-bold'>{createCourseFormik.errors.description}</small>
                                        )}
                                    </div>
                                    <div>
                                        <div className='flex space-y-2 items-start gap-x-8'>
                                            <p>تیزر دوره :</p>
                                            <div className='flex gap-x-8 items-center'>
                                                {/* <img src={PlayIcon} alt="play" onClick={() => setIsShowVideo(true)} /> */}
                                                <video className={`mt-2 rounded-lg max-w[60%] h-28`} src={video} controls>
                                                    این ویدئو در مرورگر شما پشتیبانی نمیشود
                                                </video>
                                                <div className='text-center'>
                                                    <div>
                                                        <label
                                                            htmlFor="coursePreview"
                                                            className='flex flex-wrap justify-center bg-orange rounded-[30px] py-2 px-4 mt-4 lg:cursor-pointer'

                                                        >
                                                            آپلود تیزر
                                                            <img src={UploadIcon} alt="upload" />
                                                        </label>
                                                        <input
                                                            ref={fileInputRef}
                                                            className='hidden'
                                                            name='coursePreview'
                                                            id='coursePreview'
                                                            type="file"
                                                            accept='video/mp4'
                                                            // value={createCourseFormik.values.coursePreview}
                                                            onChange={e => {
                                                                const file = e.currentTarget.files[0]
                                                                if (file) {
                                                                    const isMp4 = file.type === "video/mp4"
                                                                    const maxSiza = file.size <= 150 * 1024 * 1024

                                                                    if (!isMp4 || !maxSiza) {
                                                                        alert('فرمت فایل باید mp4 باشد و حداکثر باید ۱۵۰ مگابایت باشد')
                                                                        e.target.value = null
                                                                        return
                                                                    }

                                                                    createCourseFormik.setFieldValue("coursePreview", file)
                                                                    setVideo(URL.createObjectURL(file))
                                                                }
                                                            }}
                                                        />
                                                    </div>
                                                    <button
                                                        className='flex items-center gap-x-1 justify-center flex-wrap bg-red rounded-[30px] py-2 px-3 mt-4 mx-auto'
                                                        type='button'
                                                        onClick={handleDeleteTeaser}
                                                    >
                                                        حذف
                                                        <img className='w-4 h-4' src={XIcon} alt="delete" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                        {createCourseFormik.touched.coursePreview && createCourseFormik.errors.coursePreview && (
                                            <small className='text-red font-bold'>{createCourseFormik.errors.coursePreview}</small>
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <span>زبان آموزشی دوره :</span>
                                    <select
                                        className='outline-none rounded-[30px] text-center w-32'
                                        name="language"
                                        value={createCourseFormik.values.language}
                                        onChange={createCourseFormik.handleChange}
                                        onBlur={createCourseFormik.handleBlur}
                                    >
                                        <option value="english">انگلیسی</option>
                                        <option value="german">آلمانی</option>
                                        <option value="spanish">اسپانیایی</option>
                                        <option value="chines">چینی</option>
                                        <option value="french">فرانسوی</option>
                                        <option value="arabic">عربی</option>
                                        <option value="russian">روسی</option>
                                        <option value="hindi">هندی</option>
                                        <option value="japanese">ژاپنی</option>
                                        <option value="portuguese">پرتغالی</option>
                                    </select>
                                </div>
                                <div>
                                    <span>مهارت آموزشی دوره :</span>
                                    <select
                                        className='outline-none rounded-[30px] text-center w-32'
                                        name="skillType"
                                        value={createCourseFormik.values.skillType}
                                        onChange={createCourseFormik.handleChange}
                                    >
                                        <option value="fullSkill">تمام مهارت</option>
                                        <option value="listening">شنیداری</option>
                                        <option value="speaking">گفتاری</option>
                                        <option value="reading">خواندنی</option>
                                        <option value="writing">نوشتاری</option>
                                        <option value="grammar">قوائد</option>
                                    </select>
                                </div>
                                <div>
                                    <span>سطح آموزشی دوره :</span>
                                    <select
                                        className='outline-none rounded-[30px] text-center w-32'
                                        name="level"
                                        value={createCourseFormik.values.level}
                                        onChange={createCourseFormik.handleChange}
                                    >
                                        <option value="a1">A1</option>
                                        <option value="a2">A2</option>
                                        <option value="b1">B1</option>
                                        <option value="b2">B2</option>
                                        <option value="c1">C1</option>
                                        <option value="c2">C2</option>
                                    </select>
                                </div>
                                <div>
                                    <span>نوع دوره :</span>
                                    <select
                                        className='outline-none rounded-[30px] text-center w-32'
                                        name="courseType"
                                        value={createCourseFormik.values.courseType}
                                        onChange={createCourseFormik.handleChange}
                                    >
                                        <option value="offline">ضبط شده</option>
                                        <option value="online">آنلاین</option>
                                    </select>
                                </div>
                                <small>( اطلاعات فصل ها و قسمت ها در صفحه بعد ایجاد میشود.)</small>
                                <div className='flex items-center gap-x-2 justify-center'>
                                    <button type='submit' className='flex items-center gap-x-2 bg-orange rounded-[30px] py-2 px-4 mt-4'>
                                        <img src={RightArrowIcon} alt="arrow" />
                                        مرحله بعد
                                    </button>
                                    <button type='button' className='flex items-center gap-x-1 bg-red rounded-[30px] py-2 px-3 mt-4' onTouchEnd={handleCloseModal} onClick={handleCloseModal}>
                                        بازگشت
                                        <img className='w-4 h-4' src={XIcon} alt="return" />
                                    </button>

                                </div>
                            </form>
                        )
                    }

                    { /* second step */
                        step === 'step2' && <AddCourseSecondStep resFirstStep={resFirstStep} setIsSuccess={setIsSuccess} setIsShowModal={setIsShowModal} setResSecondStep={setResSecondStep} setStep={setStep} />
                    }


                    {/* third step */}
                    {
                        step === 'step3' && <AddCourseThirdStep resFirstStep={resFirstStep[1]} setIsSuccess={setIsSuccess} resSecondStep={resSecondStep} setIsShowModal={setIsShowModal} setStep={setStep} setLoading={setLoading} />

                    }
                </section>
            </div>

            <div className={`${!loading ? 'hidden' : 'flex'} items-center gap-x-2 fixed top-4 rounded-2xl px-4 py-2 right-4 z-10 bg-tosca`}>
                <NotifLoader />
                <div>درحال ارسال اطلاعات</div>
            </div>
        </>
    )
}

