import React from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Cookies from 'js-cookie'
import axios from 'axios'

export default function Offer() {

    const sendEmailFormik = useFormik({
        initialValues: {
            email: ''
        },

        validationSchema: Yup.object({
            email: Yup.string()
                .email("فرمت ایمیل نامعتبر است")
                .required("ایمیل الزامیست")

        }),

        onSubmit: async value => {
            try {
                const token = Cookies.get('user_data')
                const res = await axios.post('http://localhost:5000/api/email/send-email', value, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                console.log(res)
            } catch (err) {
                console.log(err)
            }
        }

    })

    return (
        <div className="offer min-h-[15.6rem] text-center lg:text-right bg-yellow text-black rounded-[20px] lg:pt-16 px-8 py-8 lg:py-0 lg:pb-[4.7rem]">
            <p className="offer-title font-semibold leading-[22.88px]">پیشنهاد ویژه!</p>
            <div className="offer-content flex flex-col items-center gap-y-6 lg:flex-row lg:items-center lg:gap-40">
                <h3 className="offer-text font-bold text-[25px] leading-9  max-w-[24.5rem]">برای اطلاع از آخرین دوره ها و تخفیف ها در <span className='text-white'>خبر
                    نامه</span> ثبت نام کنید!</h3>
                <form onSubmit={sendEmailFormik.handleSubmit} className="offer-email flex flex-col w-full mx-auto lg:w-[15.4rem] lg:mx-0 gap-2">
                    <input
                        type="email"
                        name="email"
                        placeholder="آدرس ایمیل خود را وارد کنید."
                        className="email-input h-[2.5rem] text-center rounded-[20px] placeholder:text-black outline-none border-none"
                        value={sendEmailFormik.values.email}
                        onChange={sendEmailFormik.handleChange}
                        onBlur={sendEmailFormik.handleBlur}
                    />
                    {sendEmailFormik.touched.email && sendEmailFormik.errors.email ? (
                        <div className='text-red text-base'>{sendEmailFormik.errors.email}</div>
                    ) : null}
                    <button type='submit' className='bg-tosca rounded-[20px] h-[2.5rem] font-semibold'>ارسال</button>
                </form>

            </div>
        </div>
    )
}
