import React, { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { ErrorMessage, Field, Formik, useFormik } from 'formik'
import * as Yup from 'yup'
import Cookies from 'js-cookie'

import KeyIcon from '../assets/Icons/KeyIcon.svg'
import PhoneIcon from '../assets/Icons/Phone-Login-Icon.svg'
import BackgroundPhoneIMG from '../assets/Images/log-in-background-phone1.jpg'
import BackgroundDesktopIMG from '../assets/Images/log-in-background-desktop.jpg'
import StudentIMG from '../assets/Images/login-signup-student.png'
import TeacherIMG from '../assets/Images/login-signup-teacher.png'
import '../assets/Styles/Login.css'

export default function LoginPage() {
    const navigate = useNavigate()
    const dialogRef = useRef(null)

    const [userType, setUserType] = useState('student-admin')
    const [screenWidth, setScreenWidth] = useState(window.innerWidth)

    window.addEventListener('resize', () => {
        setScreenWidth(window.innerWidth)
    })

    const loginFormik = useFormik({
        initialValues: {
            phoneNumber: "",
            password: "",
        },

        validationSchema: Yup.object({
            phoneNumber: Yup.string()
                .matches(/^09\d{9}$/, "شماره تلفن نامعتبر است")
                .required("شماره تلفن الزامی است"),
            password: Yup.string()
                .min(8, "رمز باید حداقل ۸ کاراکتر باشد")
                .required("رمز عبور الرامی است"),
        }),

        onSubmit: async (values, { resetForm }) => {
            try {
                const res = userType === 'student-admin' ? await axios.post("https://api.nalingo.com/api/auth/login", values) : await axios.post("https://api.nalingo.com/api/auth/login/teacher", values)
                Cookies.set("user_data", res.data.token, { Secure: false, SameSite: "Strict" })
                Cookies.set("user_role", res.data.role, { Secure: false, SameSite: "Strict" })
                Cookies.set("user_UUID", res.data.userUUID, { Secure: false, SameSite: "Strict" })
                resetForm()
                navigate('/')
            } catch (err) {
                if (err.response) {
                    alert(err.response.data.message);
                } else {
                    alert("ارتباط با سرور برقرار نشد");
                }
            }
        }
    })

    useEffect(() => {
        loginFormik.resetForm()
    }, [userType])

    const handleOpenDialog = () => {
        dialogRef.current.showModal()
    }
    const handleCloseDialog = () => {
        dialogRef.current.closeModal()
    }

    return (
        <div>
            <div className=' absolute h-screen w-full z-[-1]'>
                <picture>
                    <source media='(min-width: 650px)' srcSet={BackgroundDesktopIMG} />
                    <img className='h-full w-full' src={BackgroundPhoneIMG} loading='lazy' alt="background-image" />
                </picture>
            </div>
            <div className='h-screen flex items-center px-4 justify-center'>
                <form onSubmit={loginFormik.handleSubmit} className='relative bg-form-background p-6 flex flex-col space-y-4 rounded-[30px] min-w-72 w-[22rem] mx-auto lg:w-[37rem] lg:p-8 lg:h-[30rem]'>
                    <div className={`${userType === 'teacher' && screenWidth >= 1024 ? 'block' : 'hidden'} lg:absolute h-full lg:right-0 lg:top-1/2 lg:translate-x-full lg:-translate-y-1/2`}>
                        <img className='w-full h-full object-contain' loading='lazy' src={TeacherIMG} alt="TeacherIMG" />
                    </div>
                    <div className='flex items-center justify-evenly'>
                        <button type='button' style={userType === 'student-admin' ? { color: 'black' } : { color: 'white' }} onClick={() => setUserType('student-admin')}>کاربر / مدیر </button>
                        |
                        <button type='button' style={userType === "teacher" ? { color: 'black' } : { color: 'white' }} onClick={() => setUserType('teacher')}>استاد</button>
                    </div>
                    <div className='space-y-2 text-black font-normal'>
                        <label className='text-lg' htmlFor='phoneNumber'>شماره تلفن : </label>
                        <div className='flex ltr bg-white items-center gap-x-4 w-full rounded-[10px] px-[.6rem] py-[.5rem] lg:py-4'>
                            <span>
                                <img src={PhoneIcon} alt="icon" />
                            </span>
                            <input className='border-none outline-none w-full'
                                id='phoneNumber'
                                type="text"
                                name="phoneNumber"
                                placeholder='09*********'
                                value={loginFormik.values.phoneNumber}
                                onChange={loginFormik.handleChange}
                            />
                        </div>
                        {loginFormik.touched.phoneNumber && loginFormik.errors.phoneNumber && (
                            <small className='text-red font-bold'>{loginFormik.errors.phoneNumber}</small>
                        )}
                    </div>

                    <div className='space-y-2 text-black font-normal'>
                        <label className='text-lg' htmlFor='password'>رمز عبور:</label>
                        <div className='flex ltr bg-white items-center gap-x-4 w-full rounded-[10px] px-[.6rem] py-[.5rem] lg:py-4'>
                            <span>
                                <img src={KeyIcon} alt="icon" />
                            </span>
                            <input className='border-none outline-none w-full'
                                id='password'
                                type="password"
                                name='password'
                                placeholder='رمز را وارد کنید'
                                value={loginFormik.values.password}
                                onChange={loginFormik.handleChange}
                            />
                        </div>
                        {loginFormik.touched.password && loginFormik.errors.password && (
                            <small className='text-red font-bold'>{loginFormik.errors.password}</small>
                        )}
                    </div>
                    <div className='flex flex-col items-center space-y-4 font-normal text-2xl'>
                        <button type='submit' className='bg-orange px-12 py-[.3rem] rounded-[35px] shadow-xl lg:px-[5.3rem] lg:py-4'>ورود</button>
                        <Link to='/sign-up-student'>ثبت نام </Link>
                    </div>

                    <div className={`${userType === 'student-admin' && screenWidth >= 1024 ? 'block' : 'hidden'} lg:absolute h-full lg:left-0 lg:top-1/2 lg:-translate-x-full lg:-translate-y-1/2`}>
                        <img className='w-full h-full object-contain' loading='lazy' src={StudentIMG} alt="StudentIMG" />
                    </div>
                </form>
            </div>
            <dialog ref={dialogRef} className='fixed m-auto bg-modal-background z-10 min-w-72 w-[22rem] outline-none p-4 text-black rounded-[30px] backdrop:bg-modal-backdrop'>
                <div className='text-center space-y-8'>
                    <p> اطلاعات اشتباه وارد شده است</p>
                    <button className='bg-orange px-12 py-[.3rem] rounded-[35px] shadow-xl outline-none' to={'#'} onClick={handleCloseDialog}>متوجه شدم</button>
                </div>
            </dialog>
        </div>
    )
}

