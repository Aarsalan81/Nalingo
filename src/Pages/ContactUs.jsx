import React from 'react'
import Header from '../Components/Header'
import LocationIcon from '../assets/Icons/Location.svg'
import PhoneIcon from '../assets/Icons/Phone.svg'
import EmailIcon from '../assets/Icons/Email.svg'
import Footer from '../Components/Footer'
import { useFormik } from 'formik'
import * as Yup from 'yup'

function ContactUs() {

    const contactUsFormik = useFormik({
        initialValues: {
            phoneNumber: '',
            email: '',
            topic: '',
            message: ''
        },

        onSubmit: (values, {resetForm}) => {
            console.log(values)
            resetForm()
        }
    })

    return (
        <div>
            <Header />
            <section className="top-page px-6 lg:py-12 lg:px-0 min-w-[330px] lg:max-w-[1054px] lg:mx-auto mt-8">
                <div className="top-page-wrapper bg-tosca rounded-[15px] px-6 py-10">
                    <div className="bottom-header space-y-4 text-black text-center max-w-[510px] lg:mx-auto">
                        <h1 className="title-page font-bold text-2xl lg:text-[30px]">تماس با ما</h1>
                        <p className="name-page font-semibold">خانه &gt; تماس یا ما</p>
                        <p className="name-page font-medium text-xl">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه</p>
                    </div>
                </div>
            </section>
            <main>
                <div className='main-wrapper max-w-[1050px] px-6 pt-12 lg:mx-auto lg:px-0'>
                    <section className="about-us-section text-black lg:flex lg:justify-between">
                        {/* about us description */}
                        <div className='max-w-[28rem]'>
                            <h1 className='font-bold text-2xl'>با ما در تماس باشید</h1>
                            <p className='mt-6'>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه</p>
                            <div className='contact flex flex-col gap-y-4 lg:px-0 lg:flex-col font-normal lg:gap-x-16 text-sm mt-8'>
                                <p className="flex items-center gap-[5px] font-medium">
                                    <img src={LocationIcon} alt="location" className='text-black' />
                                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم
                                </p>
                                <a href="mailto:info@haftkhan.com" className="flex items-center gap-[5px] leading-[23.8px]">
                                    <img src={EmailIcon} alt="email" />
                                    info@haftkhan.com</a>
                                <a href="tel:09125554444" className="flex items-center gap-[5px] leading-[23.8px]">
                                    <img src={PhoneIcon} alt="phone" />
                                    09125554444</a>
                                <div className="flex gap-[.4rem]">
                                    <a href="#" className="w-8 h-8 bg-white rounded-full text-white">
                                    </a>
                                    <a href="#" className="w-8 h-8 bg-white rounded-full text-white">
                                    </a>
                                    <a href="#" className="w-8 h-8 bg-white rounded-full text-white">
                                    </a>
                                </div>
                            </div>
                        </div>
                        {/* form */}
                        <div className='pt-12'>
                            <form className='space-y-3' onSubmit={contactUsFormik.handleSubmit}>
                                <div className='space-y-3 lg:flex lg:items-baseline lg:gap-x-4'>
                                    <input
                                        className='w-full h-[2.6rem] rounded-[15px] border-[1px] outline-none border-tosca px-4 bg-gray placeholder:text-right placeholder:text-black placeholder:font-medium'
                                        type="tel"
                                        placeholder='شماره تلفن خود را وارد کنید'
                                        name='phoneNumber'
                                        value={contactUsFormik.values.phoneNumber}
                                        onChange={contactUsFormik.handleChange}
                                    />
                                    <input
                                        className='w-full h-[2.6rem] rounded-[15px] border-[1px] outline-none border-tosca px-4 bg-gray placeholder:text-black placeholder:font-medium'
                                        type="email"
                                        placeholder='ایمیل خود را وارد کنید'
                                        name='email'
                                        value={contactUsFormik.values.email}
                                        onChange={contactUsFormik.handleChange}
                                    />
                                </div>
                                <input
                                    className='w-full h-[2.6rem] rounded-[15px] border-[1px] outline-none border-tosca px-4 bg-gray placeholder:text-black placeholder:font-medium'
                                    type="text"
                                    placeholder='موضوع پیام شما چیست؟'
                                    name='topic'
                                    value={contactUsFormik.values.topic}
                                    onChange={contactUsFormik.handleChange}
                                />
                                <input
                                    className='w-full h-[2.6rem] rounded-[15px] border-[1px] outline-none border-tosca px-4 bg-gray placeholder:text-black placeholder:font-medium'
                                    type="text"
                                    placeholder='متن پیام'
                                    name='message'
                                    value={contactUsFormik.values.message}
                                    onChange={contactUsFormik.handleChange}
                                />
                                <button
                                    type='submit'
                                    className='w-full h-[2.6rem] rounded-[20px] border-[1px] bg-tosca border-none px-4 placeholder:text-black placeholder:font-bold'
                                >
                                    ارسال
                                </button>
                            </form>
                        </div>
                    </section>
                </div>
            </main>
            <footer className='lg:pb-6 pt-20 text-black'>
                <Footer />
            </footer>
        </div>
    )
}

export default ContactUs