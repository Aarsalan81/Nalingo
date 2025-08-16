import React, { useEffect, useRef, useState } from 'react'
import { ErrorMessage, Field, Formik, useFormik } from 'formik'
import { Link, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import * as Yup from 'yup'
import axios from 'axios'

import BackgroundPhoneIMG from '../assets/Images/log-in-background-phone1.jpg'
import BackgroundDesktopIMG from '../assets/Images/log-in-background-desktop.jpg'
import KeyIcon from '../assets/Icons/KeyIcon.svg'
import PhoneIcon from '../assets/Icons/Phone-Login-Icon.svg'
import StudentIMG from '../assets/Images/login-signup-student.png'
import TeacherIMG from '../assets/Images/login-signup-teacher.png'

export default function SignupStudent() {
    const dialogRef = useRef(null)

    const otp1Ref = useRef()
    const otp2Ref = useRef()
    const otp3Ref = useRef()
    const otp4Ref = useRef()
    const otp5Ref = useRef()
    const otp6Ref = useRef()

    const navigate = useNavigate()

    const [step, setStep] = useState(1)
    const [inputOtpFocus, setInputOtpFocus] = useState(1)
    const [userType, setUserType] = useState('student')
    const [screenWidth, setScreenWidth] = useState(window.innerWidth)
    const [phone, setPhone] = useState('')
    const [pass, setPass] = useState('')
    const [count, setCount] = useState()

    useEffect(() => {
        const handleResize = () => setScreenWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        }
    }, []);

    useEffect(() => {
        if (step === 2) {
            setCount(120)
            const timer = setInterval(() => {
                setCount(prev => {
                    if (prev > 0) return prev - 1
                    clearInterval(timer)
                    return 0
                })
            }, 1000)
            return () => clearInterval(timer)
        }
    }, [step])

    const formatTime = seconds => {
        const m = String(Math.floor(seconds / 60)).padStart(2, '0')
        const s = String(seconds % 60).padStart(2, '0')
        return `${m}:${s}`
    }



    // fill information
    const informationFormik = useFormik({
        initialValues: {
            phoneNumber: "",
            password: "",
            confirmPassword: "",
        },

        validationSchema: Yup.object({
            phoneNumber: Yup.string()
                .matches(/^09\d{9}$/, "شماره تلفن نامعتبر است")
                .required("شماره تلفن الزامی است"),
            password: Yup.string()
                .min(8, "رمز باید حداقل ۸ کاراکتر باشد")
                .required("رمز عبور الرامی است"),
            confirmPassword: Yup.string()
                .oneOf([Yup.ref("password"), null], "رمز ها باید یکسان باشند")
                .required("تکرار رمز عبور الزامی است"),
        }),

        onSubmit: async (values, { resetForm }) => {
            try {
                const res = userType === 'teacher' ? await axios.post("https://api.nalingo.com/api/auth/register/teacher", values) : await axios.post("https://api.nalingo.com/api/auth/register", values)
                setPhone(values.phoneNumber)
                setPass(values.password)
                resetForm()
                setStep(2)
            } catch (err) {
                alert(err.response.data.message)
            }
        }
    })

    // send OTP code
    const OTPformik = useFormik({
        initialValues: {
            otp1: "",
            otp2: "",
            otp3: "",
            otp4: "",
            otp5: "",
            otp6: "",
        },

        validationSchema: Yup.object({
            otp1: Yup.string()
                .required()
                .matches(/^\d$/, "فقظ یک رقم"),
            otp2: Yup.string()
                .required()
                .matches(/^\d$/, "فقظ یک رقم"),
            otp3: Yup.string()
                .required()
                .matches(/^\d$/, "فقظ یک رقم"),
            otp4: Yup.string()
                .required()
                .matches(/^\d$/, "فقظ یک رقم"),
            otp5: Yup.string()
                .required()
                .matches(/^\d$/, "فقظ یک رقم"),
            otp6: Yup.string()
                .required()
                .matches(/^\d$/, "فقظ یک رقم"),
        }),

        onSubmit: async values => {

            try {
                const otpCode = values.otp1 + values.otp2 + values.otp3 + values.otp4 + values.otp5 + values.otp6

                const signupReq = { otp: otpCode, phoneNumber: phone }
                const signuprRes = userType === 'teacher' ? await axios.post("https://api.nalingo.com/api/auth/register/teacher-verify", signupReq) : await axios.post("https://api.nalingo.com/api/auth/register-verify", signupReq)

                try {
                    const loginReq = { phoneNumber: phone, password: pass };
                    const loginRes = userType === 'teacher' ? await axios.post("https://api.nalingo.com/api/auth/login/teacher", loginReq) : await axios.post("https://api.nalingo.com/api/auth/login", loginReq)
                    Cookies.set("user_data", loginRes.data.token, { Secure: false, SameSite: "Strict" })
                    Cookies.set("user_role", loginRes.data.role, { Secure: false, SameSite: "Strict" })
                    navigate("/", { replace: true, state: { registered: true } })

                } catch (err) {
                    alert(err.response?.data?.message)
                }

            } catch (err) {
                alert(err.response?.data?.message)
            }



        }
    })

    // reset form after switch
    useEffect(() => {
        informationFormik.resetForm()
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
                {step === 1 && (
                    <form onSubmit={informationFormik.handleSubmit} className='relative bg-form-background p-6 flex flex-col space-y-4 rounded-[30px] min-w-72 w-[22rem] mx-auto lg:w-[37rem] lg:p-12'>
                        <div className={`${userType === 'teacher' && screenWidth >= 1024 ? 'block' : 'hidden'} lg:absolute h-full lg:right-0 lg:top-1/2 lg:translate-x-full lg:-translate-y-1/2`}>
                            <img className='w-full h-full object-contain' src={TeacherIMG} alt="TeacherIMG" />
                        </div>
                        <div className='flex items-center justify-evenly'>
                            <button type='button' style={userType === 'student' ? { color: 'black' } : { color: 'white' }} onTouchEnd={() => setUserType('student')} onClick={() => setUserType('student')}>کاربر </button>
                            |
                            <button type='button' style={userType === "teacher" ? { color: 'black' } : { color: 'white' }} onTouchEnd={() => setUserType('teacher')} onClick={() => setUserType('teacher')}>استاد</button>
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
                                    value={informationFormik.values.phoneNumber}
                                    onChange={informationFormik.handleChange}
                                />
                            </div>
                            {informationFormik.touched.phoneNumber && informationFormik.errors.phoneNumber && (
                                <small className='text-red font-bold'>{informationFormik.errors.phoneNumber}</small>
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
                                    value={informationFormik.values.password}
                                    onChange={informationFormik.handleChange}
                                />
                            </div>
                            {informationFormik.touched.password && informationFormik.errors.password && (
                                <small className='text-red font-bold'>{informationFormik.errors.password}</small>
                            )}
                        </div>
                        <div className='space-y-2 text-black font-normal'>
                            <label className='text-lg' htmlFor='confirmPassword'>تکرار رمز عبور:</label>
                            <div className='flex ltr bg-white items-center gap-x-4 w-full rounded-[10px] px-[.6rem] py-[.5rem] lg:py-4'>
                                <span>
                                    <img src={KeyIcon} alt="icon" />
                                </span>
                                <input className='border-none outline-none w-full'
                                    id='confirmPassword'
                                    type="password"
                                    name='confirmPassword'
                                    placeholder='رمز را وارد کنید'
                                    value={informationFormik.values.confirmPassword}
                                    onChange={informationFormik.handleChange}
                                />
                            </div>
                            {informationFormik.touched.confirmPassword && informationFormik.errors.confirmPassword && (
                                <small className='text-red font-bold'>{informationFormik.errors.confirmPassword}</small>
                            )}
                        </div>
                        <div className='flex flex-col items-center space-y-4 font-normal text-2xl'>
                            <button type='submit' className='bg-orange px-12 py-[.3rem] rounded-[35px] shadow-xl lg:px-[5.3rem] lg:py-4'>مرحله بعد</button>
                        </div>

                        <div className={`${userType === 'student' && screenWidth >= 1024 ? 'block' : 'hidden'} lg:absolute h-full lg:left-0 lg:top-1/2 lg:-translate-x-full lg:-translate-y-1/2`}>
                            <img className='w-full h-full object-contain' src={StudentIMG} alt="StudentIMG" />
                        </div>
                    </form>
                )}
                {step === 2 && (
                    <form onSubmit={OTPformik.handleSubmit} className='relative bg-form-background p-6 pb-16 flex flex-col rounded-[30px] min-w-72 w-[22rem] mx-auto lg:w-[37rem] lg:p-12 lg:h-[30rem]'>

                        <div className={`${userType === 'professor' && screenWidth >= 1024 ? 'block' : 'hidden'} lg:absolute h-full lg:right-0 lg:top-1/2 lg:translate-x-full lg:-translate-y-1/2`}>
                            <img className='w-full h-full object-contain' src={TeacherIMG} alt="TeacherIMG" />
                        </div>
                        <section className='flex items-center justify-evenly'>
                            <button type='button' style={userType === 'student' ? { color: 'black' } : { color: 'white' }}>کاربر </button>
                            |
                            <button type='button' style={userType === "professor" ? { color: 'black' } : { color: 'white' }}>استاد</button>
                        </section>
                        <p className='mt-16 lg:text-center'>کد 6رقمی ارسال شده به ایمیلتان را وارد کنید. ({count > 0 ? formatTime(count) : '00:00'})</p>
                        <section className="flex gap-[.2rem] px-8 mt-8 ltr">
                            {["otp1", "otp2", "otp3", "otp4", "otp5", "otp6"].map((name, index) => (
                                <input
                                    key={name}
                                    ref={(el) => (window[`otpRef${index + 1}`] = el)} // ذخیره refs در window یا یک آرایه ثابت
                                    className="w-full rounded-[10px] h-10 lg:h-16 outline-none text-center font-bold"
                                    type="text"
                                    name={name}
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={OTPformik.values[name]}
                                    onChange={(e) => {
                                        const value = e.target.value.replace(/\D/, "");
                                        OTPformik.setFieldValue(name, value);

                                        // فوکوس به بعدی اگر مقدار وارد شد
                                        if (value && index < 5) {
                                            window[`otpRef${index + 2}`]?.focus();
                                        }
                                    }}
                                    onKeyUp={(e) => {
                                        if (e.key === "Backspace" && !e.target.value && index > 0) {
                                            // فوکوس به قبلی
                                            window[`otpRef${index}`]?.focus();
                                        }
                                    }}
                                    onPaste={(e) => {
                                        e.preventDefault();
                                        const pasteData = e.clipboardData
                                            .getData("Text")
                                            .replace(/\D/g, "")
                                            .slice(0, 6);

                                        pasteData.split("").forEach((digit, idx) => {
                                            OTPformik.setFieldValue(`otp${idx + 1}`, digit);
                                        });

                                        // فوکوس به آخرین رقم وارد شده
                                        const nextIndex = pasteData.length < 6 ? pasteData.length : 6;
                                        window[`otpRef${nextIndex}`]?.focus();
                                    }}
                                />
                            ))}
                        </section>

                        <div className='font-normal text-2xl text-center mt-8 lg:mt-16'>
                            <button type='submit' className='bg-orange px-12 py-[.3rem] rounded-[35px] shadow-xl lg:px-[5.3rem] lg:py-4'>ثبت نام</button>
                        </div>

                        <div className={`${userType === 'student' && screenWidth >= 1024 ? 'block' : 'hidden'} lg:absolute h-full lg:left-0 lg:top-1/2 lg:-translate-x-full lg:-translate-y-1/2`}>
                            <img className='w-full h-full object-contain' src={StudentIMG} alt="StudentIMG" />
                        </div>
                    </form>
                )}
                {/* {step === 3 && (
                    <section className='relative bg-form-background p-6 pb-16 flex flex-col items-center rounded-[30px] min-w-72 w-[22rem] mx-auto lg:w-[37rem] lg:p-12 lg:h-[25rem]'>
                        <p className='text-center'>شما ثبت نام شدید لطفا در اسرع وقت نسبت به تکمیل اطلاعات خود در پنل کاربری اقدام کنید</p>
                        <div className='font-normal text-2xl mt-8 lg:mt-24'>
                            <Link className='bg-orange px-12 py-[.3rem] rounded-[35px] shadow-xl lg:px-[5.3rem] lg:py-4' to='/'>خانه</Link>
                        </div>
                        {screenWidth >= 1024 && (
                            <div className='lg:absolute h-full lg:left-0 lg:top-1/2 lg:-translate-x-full lg:-translate-y-1/2'>
                                <img className='w-full h-full object-contain' src={StudentIMG} alt="StudentIMG" />
                            </div>
                        )}


                    </section>
                )} */}
            </div>
        </div>
    )
}

{/* <dialog ref={dialogRef} className='fixed m-auto bg-modal-background z-10 min-w-72 w-[22rem] outline-none p-4 text-black rounded-[30px] backdrop:bg-modal-backdrop'>
    <div className='text-center space-y-8'>
        <p>کد اشتباه وارد شده است</p>
        <button className='bg-orange px-12 py-[.3rem] rounded-[35px] shadow-xl outline-none' to={'#'} onClick={handleCloseDialog}>متوجه شدم</button>
    </div>
</dialog> */}