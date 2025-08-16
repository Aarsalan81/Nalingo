import React, { useRef, useState, useEffect } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'
import Cookies from 'js-cookie'

import UploadIcon from '../../../assets/Icons/UploadIcon.svg'
import XIcon from '../../../assets/Icons/X-Icon.svg'
import CheckIcon from '../../../assets/Icons/Check-Icon.svg'
import ProfileIMG from '../../../assets/Images/profile-img.jpg'
import PlayIcon from '../../../assets/Icons/Play-Teaser-Icon.svg'
import NotifLoader from '../../../Components/NotifLoader'

export default function CompleteInformation(props) {
    const fileImageRef = useRef()
    const fileVideoRef = useRef()

    const [image, setImage] = useState(null)
    const [video, setVideo] = useState(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (props.detailResponse.teacherPhoto) {
            setImage(props.detailResponse.teacherPhoto);
        }
        if (props.detailResponse.teachingPreview) {
            setVideo(props.detailResponse.teachingPreview);
        }
    }, [props.detailResponse]);


    const handleCloseModal = () => {
        props.setIsShowModal(false)
        teacherDetailFormik.resetForm()
    }

    const handleUploadImage = e => {
        const file = e.currentTarget.files[0]
        const maxSiza = file.size <= 8 * 1024 * 1024
        if (file) {
            const isJpeg = file.type === "image/jpeg"

            if (!isJpeg || !maxSiza) {
                alert('فرمت عکس باید jpg باشد و حداکثر ۸ مگابایت باشد')
                e.target.value = ''
                return
            }

            teacherDetailFormik.setFieldValue("teacherPhoto", file)
            setImage(URL.createObjectURL(file))
        }
    }

    const handleRemoveProfile = () => {
        setImage(null)
        teacherDetailFormik.setFieldValue("teacherPhoto", '')
        if (fileImageRef.current) {
            fileImageRef.current.value = null
        }

    }

    const handleUploadVideo = e => {
        const file = e.currentTarget.files[0]
        const maxSiza = file.size <= 150 * 1024 * 1024
        if (file) {
            const isMp4 = file.type === "video/mp4"

            if (!isMp4 || !maxSiza) {
                alert('فرمت فایل باید mp4 باشد و حداکثر باید ۱۵۰ مگابایت باشد')
                e.target.value = ''
                return
            }

            teacherDetailFormik.setFieldValue("teachingPreview", file)
            setVideo(URL.createObjectURL(file))
        }
    }

    const handleRemoveVideo = () => {
        console.log(fileVideoRef.current.files[0])
        setVideo('')
        teacherDetailFormik.setFieldValue("teachingPreview", '')
        if (fileVideoRef.current) {
            fileVideoRef.current.value = null
        }
    }

    const teacherDetailFormik = useFormik({
        initialValues: {
            teacherPhoto: props.detailResponse.teacherPhoto || '',
            teacherName: props.detailResponse.teacherName || '',
            email: props.detailResponse.email || '',
            bio: props.detailResponse.bio || '',
            cardNumber: props.detailResponse.cardNumber || '',
            iban: props.detailResponse.iban || '',
            teachingPreview: props.detailResponse.teachingPreview || '',
        },

        validationSchema: Yup.object({
            teacherName: Yup.string()
                .min(3, 'نام باید حداقل ۳ کاراکتر باشد'),
            email: Yup.string()
                .email('ایمیل نامعتبر است'),
            bio: Yup.string()
                .max(150, 'بایوگرافی نباید بیشتر از 150 کاراکتر باشد')
                .min(10, 'بیوگرافی باید حداقل ۱۰ کاراکتر باشد'),
            cardNumber: Yup.string()
                .matches(/^\d{16}$/, 'شماره کارت نامعتبر است'),
            iban: Yup.string()
                .matches(/^IR\d{24}$/, 'شماره شبا نامعتبر است'),
        }),

        onSubmit: async values => {
            try {
                setLoading(true)
                const formData = new FormData()
                formData.append('teacherPhoto', values.teacherPhoto)
                formData.append('teacherName', values.teacherName)
                formData.append('email', values.email)
                formData.append('bio', values.bio)
                formData.append('cardNumber', values.cardNumber)
                formData.append('iban', values.iban)
                formData.append('teachingPreview', values.teachingPreview)

                const token = Cookies.get('user_data')
                const res = await axios.put('https://api.nalingo.com/api/teachers', formData, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'multipart/form-data'
                    }
                })
                setLoading(false)
                props.setIsShowModal(false)
                teacherDetailFormik.resetForm()
                props.setProfileIsSuccess(true)

            } catch (err) {
                alert(err.response?.data?.message)
            }


        }
    })

    return (
        <>
            <section className='absolute z-20 bg-panel-menu text-black top-4 left-1/2 -translate-x-1/2 rounded-[30px] py-6 px-8 lg:w-3/5'>
                <form className='space-y-2' onSubmit={teacherDetailFormik.handleSubmit}>
                    <div className='text-center text-black'>
                        <div className='relative'>
                            <div className='overflow-hidden rounded-full mx-auto lg:w-24 lg:h-24'>
                                <img className='w-full h-full' src={image ? image : ProfileIMG} alt="profile" />
                            </div>
                            <div className='flex flex-col gap-y-2 absolute top-1/2 right-[63%] -translate-y-1/2'>
                                <label className='text-black cursor-pointer' htmlFor="teacherPhoto">تغییر پروفایل</label>
                                <input
                                    ref={fileImageRef}
                                    className='hidden'
                                    type="file"
                                    id='teacherPhoto'
                                    name='teacherPhoto'
                                    onChange={e => handleUploadImage(e)}
                                />
                                <button type='button' className='text-red' onClick={handleRemoveProfile}>حذف پروفایل</button>
                            </div>
                            {teacherDetailFormik.touched.teacherPhoto && teacherDetailFormik.errors.teacherPhoto ? (
                                <div className='text-red text-sm'>{teacherDetailFormik.errors.teacherPhoto}</div>
                            ) : null}
                        </div>
                        {/* <small>(عکس باید حداکثر 8 مگابایت باشد.)</small> */}
                    </div>
                    <div>
                        <div className='flex flex-col space-y-2'>
                            <label htmlFor="teacherName">نام  و نام خانوادگی :</label>
                            <input
                                className='rounded-[30px] outline-none px-4 py-2 shadow-lg'
                                name='teacherName'
                                id='teacherName'
                                type="text"
                                value={teacherDetailFormik.values.teacherName}
                                onChange={teacherDetailFormik.handleChange}
                            />
                        </div>
                        {teacherDetailFormik.touched.teacherName && teacherDetailFormik.errors.teacherName ? (
                            <div className='text-red text-sm'>{teacherDetailFormik.errors.teacherName}</div>
                        ) : null}
                    </div>
                    <div>
                        <div className='flex flex-col space-y-2'>
                            <label htmlFor="email">ایمیل :</label>
                            <input
                                className='rounded-[30px] outline-none px-4 py-2 shadow-lg'
                                name='email'
                                id='email'
                                type="email"
                                value={teacherDetailFormik.values.email}
                                onChange={teacherDetailFormik.handleChange}
                            />
                        </div>
                        {teacherDetailFormik.touched.email && teacherDetailFormik.errors.email ? (
                            <div className='text-red text-sm'>{teacherDetailFormik.errors.email}</div>
                        ) : null}
                    </div>
                    <div>
                        <div className='flex flex-col space-y-2'>
                            <label htmlFor="bio">بایوگرافی :</label>
                            <textarea
                                className='rounded-[30px] outline-none px-4 py-2 shadow-lg resize-none'
                                name='bio'
                                id='bio'
                                rows={3}
                                maxLength={150}
                                placeholder='محدودیت حروف 150 '
                                value={teacherDetailFormik.values.bio}
                                onChange={teacherDetailFormik.handleChange}
                            />
                        </div>
                        {teacherDetailFormik.touched.bio && teacherDetailFormik.errors.bio ? (
                            <div className='text-red text-sm'>{teacherDetailFormik.errors.bio}</div>
                        ) : null}
                    </div>
                    <div>
                        <div className='flex flex-col space-y-2'>
                            <label htmlFor="cardNumber">شماره کارت :</label>
                            <input
                                className='rounded-[30px] outline-none px-4 py-2 shadow-lg'
                                name='cardNumber'
                                id='cardNumber'
                                type="text"
                                value={teacherDetailFormik.values.cardNumber}
                                onChange={teacherDetailFormik.handleChange}
                            />
                        </div>
                        {teacherDetailFormik.touched.cardNumber && teacherDetailFormik.errors.cardNumber ? (
                            <div className='text-red text-sm'>{teacherDetailFormik.errors.cardNumber}</div>
                        ) : null}
                    </div>
                    <div>
                        <div className='flex flex-col space-y-2'>
                            <label htmlFor="iban">شماره شبا :</label>
                            <input
                                className='rounded-[30px] outline-none px-4 py-2 shadow-lg'
                                name='iban'
                                id='iban'
                                type="text"
                                value={teacherDetailFormik.values.iban}
                                onChange={teacherDetailFormik.handleChange}
                            />
                        </div>
                        {teacherDetailFormik.touched.iban && teacherDetailFormik.errors.iban ? (
                            <div className='text-red text-sm'>{teacherDetailFormik.errors.iban}</div>
                        ) : null}
                    </div>

                    <div>
                        <div className='flex flex-col space-y-2'>
                            <p>تیزر تدریس:</p>
                            <div className='flex gap-x-8 justify-end'>
                                <video className='rounded-[15px] max-w-[40%]' src={video} controls></video>
                                <div className=''>
                                    <div>
                                        <label htmlFor="teachingPreview" className='flex flex-wrap justify-center bg-orange rounded-[30px] py-2 px-4 mt-4 lg:cursor-pointer'>
                                            آپلود تیزر
                                            <img src={UploadIcon} alt="upload" />
                                        </label>
                                        <input
                                            ref={fileVideoRef}
                                            className='hidden'
                                            name='teachingPreview'
                                            id='teachingPreview'
                                            type="file"
                                            onChange={e => handleUploadVideo(e)}
                                        />
                                    </div>
                                    <button
                                        type='button'
                                        className='flex items-center gap-x-1 justify-center flex-wrap bg-red rounded-[30px] py-2 px-3 mt-4 mx-auto'
                                        onClick={handleRemoveVideo}
                                    >
                                        حذف
                                        <img className='w-4 h-4' src={XIcon} alt="delete" />
                                    </button>
                                </div>
                            </div>
                        </div>
                        {teacherDetailFormik.touched.teachingPreview && teacherDetailFormik.errors.teachingPreview ? (
                            <div className='text-red text-sm'>{teacherDetailFormik.errors.teachingPreview}</div>
                        ) : null}
                    </div>
                    <div className='flex items-center gap-x-2'>
                        <button type='submit' className='flex items-center gap-x-1 bg-orange rounded-[30px] py-2 px-4 mt-4'>
                            تایید
                            <img src={CheckIcon} alt="confirm" />
                        </button>
                        <button type='button' className='flex items-center gap-x-1 bg-red rounded-[30px] py-2 px-3 mt-4' onClick={handleCloseModal}>
                            بازگشت
                            <img className='w-4 h-4' src={XIcon} alt="return" />
                        </button>

                    </div>
                </form>
            </section>
            <div className={`${!loading ? 'hidden' : 'flex'} items-center gap-x-2 fixed top-4 rounded-2xl px-4 py-2 right-4 z-10 bg-tosca`}>
                <NotifLoader />
                <div>درحال ارسال اطلاعات</div>
            </div>
        </>
    )
}
