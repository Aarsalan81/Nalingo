import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Cookies from 'js-cookie'

import ShoppingIcon from '../assets/Icons/ShoppingIcon.svg'
import ContactUsIcon from '../assets/Icons/ContactUs-Icon.svg'
import HomeIcon from '../assets/Icons/HomeIcon.svg'
import CourseIcon from '../assets/Icons/CourseIcon.svg'
import MastersIcon from '../assets/Icons/MastersIcon.svg'
import AboutUsIcon from '../assets/Icons/AboutUsIcon.svg'
import UserPanelIcon from '../assets/Icons/UserPanelIcon.svg'
import MenuArrow from '../assets/Icons/Menu-Arrow.svg'

export default function Header() {
    const loaction = useLocation()
    const [isShowMenu, setIsShowMenu] = useState(false)
    return (
        <header className='pt-4'>
            <div className='px-6 flex items-center justify-between lg:max-w-[1050px] lg:px-0 my-0 mx-auto'>
                <h3 className="header-text font-semibold text-tosca text-[29px]">Nalingo</h3>
                <div className={`${isShowMenu ? 'block' : 'hidden'} fixed inset-0 bg-white opacity-50 z-10 lg:hidden`} onTouchEnd={() => setIsShowMenu(false)}></div>
                <nav className={`flex flex-col fixed top-0 bottom-0 z-10 left-full ${isShowMenu ? '-translate-x-full' : 'translate-x-full'} transition-transform rounded-l-[30px] w-1/2 bg-black z-20 lg:flex-row lg:static lg:translate-x-0 lg:justify-between lg:items-center lg:w-full lg:bg-transparent lg:mr-8 lg:gap-x-4`}>
                    <img src={MenuArrow} alt="arrow" className='absolute top-8 left-8 lg:hidden cursor-pointer' onTouchEnd={() => setIsShowMenu(false)} />
                    <ul className="tabs flex flex-col mt-28 lg:items-center list-none gap-6 lg:flex-row lg:mt-0">
                        <li className='tab py-1 lg:py-0'>
                            <Link className='no-underline flex items-center gap-x-4 pr-4 lg:pr-0 text-[18px] font-medium text-white lg:text-black' to="/">
                                <img className='lg:hidden' src={HomeIcon} alt="HomeIcon" />
                                خانه
                            </Link>
                        </li>
                        <li className={`tab w-4/5 py-1 ${loaction.pathname.includes('courses') && 'bg-tosca'} rounded-e-xl lg:w-auto lg:bg-transparent lg:py-0`}>
                            <Link className={`no-underline flex items-center gap-x-4 pr-4 lg:pr-0 text-[18px] font-medium text-white lg:${loaction.pathname.includes('courses') ? 'text-yellow' : 'text-black'}`} to="/courses">
                                <img className='lg:hidden' src={CourseIcon} alt="CourseIcon" />
                                دوره ها
                            </Link>
                        </li>
                        <li className={`tab w-4/5 py-1 ${loaction.pathname.includes('masters') && 'bg-tosca'} rounded-e-xl lg:w-auto lg:bg-transparent lg:py-0`}>
                            <Link className={`no-underline flex items-center gap-x-4 pr-4 lg:pr-0 text-[18px] font-medium text-white lg:${loaction.pathname.includes('masters') ? 'text-yellow' : 'text-black'}`} to="/masters">
                                <img className='lg:hidden' src={MastersIcon} alt="MastersIcon" />
                                اساتید
                            </Link>
                        </li>
                        <li className={`tab w-4/5 py-1 ${loaction.pathname.includes('about-us') && 'bg-tosca'} rounded-e-xl lg:w-auto lg:bg-transparent lg:py-0`}>
                            <Link className={`no-underline flex items-center gap-x-4 pr-4 lg:pr-0 text-[18px] font-medium text-white lg:${loaction.pathname.includes('about-us') ? 'text-yellow' : 'text-black'}`} to="/about-us">
                                <img className='lg:hidden' src={AboutUsIcon} alt="AboutUsIcon" />
                                درباره ما
                            </Link>
                        </li>
                        <li className={`tab w-4/5 py-1 ${loaction.pathname.includes('contact-us') && 'bg-tosca'} rounded-e-xl lg:w-auto lg:bg-transparent lg:py-0`}>
                            <Link className={`no-underline flex items-center gap-x-4 pr-4 lg:pr-0 text-[18px] font-medium text-white lg:${loaction.pathname.includes('contact-us') ? 'text-yellow' : 'text-black'}`} to="/contact-us">
                                <img className='lg:hidden' src={ContactUsIcon} alt="ContactUsIcon" />
                                تماس با ما
                            </Link>
                        </li>
                        {/* <li className="tab flex items-center gap-x-4 pr-4 lg:pr-0">
                            <img className='lg:hidden' src={} alt="" />
                            <Link className='no-underline text-[18px] font-medium text-white lg:text-black' to="/frequently-asked-questions">راهنما</Link>
                        </li> */}
                        {Cookies.get('user_role') !== 'teacher' && (
                            <li className='tab py-1 lg:py-0'>
                                <Link className='no-underline flex items-center gap-x-4 pr-4 lg:pr-0 text-[18px] font-medium text-white lg:text-black' to="/shopping-cart">
                                    <img className='lg:hidden' src={ShoppingIcon} alt="ShoppingIcon" />
                                    سبد خرید
                                </Link>
                            </li>
                        )}
                    </ul>
                    <div className={`flex ${!Cookies.get('user_data') && 'flex-col text-center'} m-0 mt-8 space-y-4 lg:space-y-0 lg:mt-0 lg:mr-0 lg:flex-row lg:items-center lg:gap-8`}>
                        {Cookies.get('user_data') ? (
                            <Link className='flex items-center gap-x-4 pr-4 lg:pr-0 lg:inline-block lg:text-center rounded-[15px] lg:w-[11.3rem] lg:h-[3.8rem] border-none no-underline text-[1.2rem] font-normal text-white lg:text-black lg:bg-tosca lg:content-center' to="/userpanel">
                                <img className='lg:hidden' src={UserPanelIcon} alt="UserPanelIcon" />
                                پنل کاربری
                            </Link>
                        ) : (
                            <>
                                <Link className='signin-link no-underline text-[1.2rem] font-normal text-white lg:text-black' to="/login">ورود</Link>
                                <Link className='signup-link rounded-[15px] lg:w-[11.3rem] lg:h-[3.8rem] border-none no-underline text-[1.2rem] font-normal text-white lg:text-black lg:bg-tosca lg:content-center' to="/sign-up-student">ثبت نام</Link>
                            </>
                        )}
                    </div>
                </nav>
                <i className='fas fa-bars w-8 h-8 content-center text-center lg:hidden' onTouchEnd={() => setIsShowMenu(true)}></i>
            </div>
        </header>
    )
}
