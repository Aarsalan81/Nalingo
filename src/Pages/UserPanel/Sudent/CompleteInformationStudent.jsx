import React, { useEffect } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'
import Cookies from 'js-cookie'

export default function CompleteInformationStudent(props) {

    const studentInformationFormik = useFormik({
        initialValues: {
            firstName: props.detailResponse.firstName || '',
            lastName: props.detailResponse.lastName || '',
            email: props.detailResponse.email || '',
            age: props.detailResponse.age || '',
            gender: props.detailResponse.gender || '',
        },

        validationSchema: Yup.object({
            firstName: Yup.string()
                .min(3, 'نام باید حداقل ۳ کاراکتر باشد'),
            lastName: Yup.string()
                .min(3, 'نام خانوادگی باید حداقل ۳ کاراکتر باشد'),
            email: Yup.string()
                .email('ایمیل نامعتبر است'),
        }),

        onSubmit: async values => {
            if (!values.age && !values.email && !values.firstName && !values.gender && !values.lastName) {
                props.setIsShowModal(false)
            } else {
                try {
                    const token = Cookies.get('user_data')
                    const res = await axios.put('https://api.nalingo.com/api/auth/profile', values, {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    })
                    props.setStudentProfileIsSuccess(true)
                    studentInformationFormik.resetForm()
                    props.setIsShowModal(false)

                } catch (err) {
                    alert(err.response?.data?.message)
                }
            }
        }
    })

    return (
        <>
            <div className='absolute z-20 bg-panel-menu text-black top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[30px] py-6 px-8 space-y-8 lg:w-3/5 lg:h-4/5'>
                <form className='space-y-6' onSubmit={studentInformationFormik.handleSubmit}>
                    <div>
                        <div className='flex flex-col space-y-2 font-normal text-lg'>
                            <label htmlFor="firstName">نام :</label>
                            <input
                                className='rounded-[30px] outline-none px-4 py-2'
                                name='firstName'
                                id='firstName'
                                type="text"
                                value={studentInformationFormik.values.firstName}
                                onChange={studentInformationFormik.handleChange}
                            />
                        </div>
                        {studentInformationFormik.touched.firstName && studentInformationFormik.errors.firstName ? (
                            <div className='text-red text-sm'>{studentInformationFormik.errors.firstName}</div>
                        ) : null}
                    </div>
                    <div>
                        <div className='flex flex-col space-y-2 font-normal text-lg'>
                            <label htmlFor="lastName">نام خانوادگی :</label>
                            <input
                                className='rounded-[30px] outline-none px-4 py-2'
                                name='lastName'
                                id='lastName'
                                type="text"
                                value={studentInformationFormik.values.lastName}
                                onChange={studentInformationFormik.handleChange}
                            />
                        </div>
                        {studentInformationFormik.touched.lastName && studentInformationFormik.errors.lastName ? (
                            <div className='text-red text-sm'>{studentInformationFormik.errors.lastName}</div>
                        ) : null}
                    </div>
                    <div>
                        <div className='flex flex-col space-y-2 font-normal text-lg'>
                            <label htmlFor="email">ایمیل</label>
                            <input
                                className='rounded-[30px] outline-none px-4 py-2'
                                name='email'
                                id='email'
                                type="email"
                                placeholder='example@gmail.com'
                                value={studentInformationFormik.values.email}
                                onChange={studentInformationFormik.handleChange}
                            />
                        </div>
                        {studentInformationFormik.touched.email && studentInformationFormik.errors.email ? (
                            <div className='text-red text-sm'>{studentInformationFormik.errors.email}</div>
                        ) : null}
                    </div>
                    <div>
                        <div className='flex flex-col space-y-2 font-normal text-lg'>
                            <label htmlFor="age">سن :</label>
                            <input
                                className='rounded-[30px] outline-none px-4 py-2'
                                name='age'
                                id='age'
                                type="number"
                                min={0}
                                value={studentInformationFormik.values.age}
                                onChange={studentInformationFormik.handleChange}
                            />
                        </div>
                    </div>
                    <div>
                        <div className='flex flex-col space-y-2 font-normal text-lg'>
                            <p>جنسیت :</p>
                            <div className='flex gap-x-4 pr-12'>
                                <div>
                                    <label htmlFor="male">مرد :</label>
                                    <input
                                        id='male'
                                        name='gender'
                                        type="radio"
                                        value='men'
                                        checked={studentInformationFormik.values.gender === 'men'}
                                        onChange={studentInformationFormik.handleChange}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="female">زن :</label>
                                    <input
                                        id='female'
                                        name='gender'
                                        type="radio"
                                        value='women'
                                        checked={studentInformationFormik.values.gender === 'women'}
                                        onChange={studentInformationFormik.handleChange}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='flex items-center gap-x-2'>
                        <button type='submit' className='bg-orange rounded-[30px] py-4 px-8 font-normal text-lg'>تمام</button>
                        <button type='button' className='bg-red rounded-[30px] py-4 px-8 font-normal text-lg' onTouchEnd={() => props.setIsShowModal(false)} onClick={() => props.setIsShowModal(false)}>بازگشت</button>
                    </div>
                </form>
            </div>
        </>
    )
}
