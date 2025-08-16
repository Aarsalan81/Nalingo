import React from 'react'
import Header from '../Components/Header'
import LocationIcon from '../assets/Icons/Location.svg'
import PhoneIcon from '../assets/Icons/Phone.svg'
import EmailIcon from '../assets/Icons/Email.svg'
import DownArrow from '../assets/Icons/Down-Arrow.svg'
import QuestionSign from '../assets/Images/question-sign.png'

function Questions() {
    return (
        <div>
            <Header />
            <main>
                <div className="main-wrapper max-w-[1050px] px-6 pt-12 lg:mx-auto lg:px-0 lg:flex lg:justify-between lg:flex-row-reverse lg:items-end">
                    {/* frequently asked questions */}
                    <section className='text-black basis-[600px]'>
                        <h2 className='text-center font-bold text-2xl lg:text-right'>سوالات متداول</h2>
                        <ul className='pt-8 space-y-7'>
                            <li>
                                <div className='flex items-center justify-between font-medium text-[25px]'>
                                    سوالات متداول اول
                                    <button className='w-6 h-6 rounded-full flex items-center justify-center bg-tosca'>
                                        <img src={DownArrow} alt="arrow" />
                                    </button>
                                </div>
                                <hr className='border-tosca mt-4' />
                            </li>
                            <li>
                                <div className='flex items-center justify-between font-medium text-[25px]'>
                                    سوالات متداول اول
                                    <button className='w-6 h-6 rounded-full flex items-center justify-center bg-tosca'>
                                        <img src={DownArrow} alt="arrow" />
                                    </button>
                                </div>
                                <hr className='border-tosca mt-4' />
                            </li>
                            <li>
                                <div className='flex items-center justify-between font-medium text-[25px]'>
                                    سوالات متداول اول
                                    <button className='w-6 h-6 rounded-full flex items-center justify-center bg-tosca'>
                                        <img src={DownArrow} alt="arrow" />
                                    </button>
                                </div>
                                <hr className='border-tosca mt-4' />
                            </li>
                            <li>
                                <div className='flex items-center justify-between font-medium text-[25px]'>
                                    سوالات متداول اول
                                    <button className='w-6 h-6 rounded-full flex items-center justify-center bg-tosca'>
                                        <img src={DownArrow} alt="arrow" />
                                    </button>
                                </div>
                                <hr className='border-tosca mt-4' />
                            </li>
                            <li>
                                <div className='flex items-center justify-between font-medium text-[25px]'>
                                    سوالات متداول اول
                                    <button className='w-6 h-6 rounded-full flex items-center justify-center bg-tosca'>
                                        <img src={DownArrow} alt="arrow" />
                                    </button>
                                </div>
                                <hr className='border-tosca mt-4' />
                            </li>
                        </ul>
                    </section>
                    {/* ask question */}
                    <section className='mt-16 text-black'>
                        <div className='flex flex-row-reverse items-end lg:flex-col lg:items-center lg:text-center'>
                            <div className=''>
                                <img src={QuestionSign} alt="question-sign" />
                            </div>
                            <div>
                                <h2 className='font-bold text-3xl mb-2'>سوالی دارید؟</h2>
                                <p>میتونی هر سوالی داری تو باکس زیر بنویسی!</p>
                            </div>
                        </div>
                        <div className='flex flex-col space-y-2 mt-4'>
                            <input type="text" placeholder='اینجا بنویس' className='w-full h-[42px] font-medium border-tosca border-[1px] rounded-[20px] placeholder:text-black placeholder:text-center outline-none px-4' />
                            <button className='w-full h-[42px] bg-tosca rounded-[20px] font-bold'>ارسال</button>
                        </div>
                    </section>
                </div>
            </main>
            <footer className='lg:pb-6 pt-20 px-6 lg:px-0 pb-4'>
                <div className="footer-wrapper text-black max-w-[60.6rem] mx-auto">

                    <div className='contact flex flex-col gap-y-4 lg:px-0 lg:flex-row font-normal lg:gap-x-16 text-sm mt-8'>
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
                    <div className=''>
                        <hr className="border-t border-gray-400 mt-6" />
                        <p className="text-center text-sm mt-8 ltr">© 2023 haftkhan • All Rights Reserved</p>

                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Questions