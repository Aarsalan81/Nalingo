import { useRef, useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Cookies from 'js-cookie'
import axios from 'axios'

import HeaderImg from '../assets/Images/image.png'
import TeacherImg from '../assets/Images/Teacher-IMG.svg'
import VideoAbout from '../assets/Images/video-picture.jpg'
import PictureAbout from '../assets/Images/about-us-IMG.jpg'
import AboutUs from '../Components/AboutUs'
import Offer from '../Components/Offer'
import Footer from '../Components/Footer'
import LeftArrow from '../assets/Icons/Left-Arrow.svg'
import RightArrow from '../assets/Icons/Right-Arrow.svg'
import CourseImg from '../assets/Images/Course.jpg'
import MenuArrow from '../assets/Icons/Menu-Arrow.svg'
import ShoppingIcon from '../assets/Icons/ShoppingIcon.svg'
import ContactUsIcon from '../assets/Icons/ContactUs-Icon.svg'
import HomeIcon from '../assets/Icons/HomeIcon.svg'
import CourseIcon from '../assets/Icons/CourseIcon.svg'
import MastersIcon from '../assets/Icons/MastersIcon.svg'
import AboutUsIcon from '../assets/Icons/AboutUsIcon.svg'
import UserPanelIcon from '../assets/Icons/UserPanelIcon.svg'
import '../assets/Styles/Home.css'


export default function Home() {
    const languageScrollRef = useRef(null)
    const languagesContainerRef = useRef(null)
    const categoryContainerRef = useRef(null)
    const coursesContainer = useRef(null)

    const [start, setStart] = useState(0)
    const [scrollLeft, setScrollLeft] = useState(0)
    const [moveAmount, setMoveAmount] = useState(0)
    const [isShowMenu, setIsShowMenu] = useState(false)
    const [responseCourses, setResponseCourses] = useState([])
    const [responseTeachers, setResponseTeachers] = useState([])

    const location = useLocation()

    useEffect(() => {
        if (location.state?.registered) {
            alert("ثبت‌نام شما انجام شد، لطفاً اطلاعات خود را در پنل کاربری تکمیل کنید.")
        }
    }, [location.state])

    useEffect(() => {
        axios.get("https://api.nalingo.com/api/courses")
            .then(res => {
                setResponseCourses(res.data.courses)
            }).catch(err => {
                alert(err.response?.data?.message)
            })

        axios.get("https://api.nalingo.com/api/teachers")
            .then(res => {
                setResponseTeachers(res.data.teachers)
            }).catch(err => {
                alert(err.response?.data?.message)
            })
    }, [])



    const categories = [
        { fa: 'جامع', en: 'fullSkill' },
        { fa: 'شنیداری', en: 'listening' },
        { fa: 'گفتاری', en: 'speaking' },
        { fa: 'خواندنی', en: 'reading' },
        { fa: 'نوشتاری', en: 'writing' },
        { fa: 'گرامر', en: 'grammar' },
    ]

    // let numberOfCircle = Math.floor(array.length / 2)
    // let numberOfRecentCourses = 6

    const handleScrollBtn = (direction) => {
        let itemOffsetWidth = languageScrollRef.current.offsetWidth
        if (direction === 'left') {
            languagesContainerRef.current.scrollLeft < languagesContainerRef.current.scrollWidth && languagesContainerRef.current.scrollBy({ left: -(itemOffsetWidth + 11) * 2, behavior: "smooth" })
        } else {
            languagesContainerRef.current.scrollLeft < 0 && languagesContainerRef.current.scrollBy({ left: (itemOffsetWidth + 11) * 2, behavior: "smooth" })
        }
    }

    const handleStartTouch = (touchStartPosition) => {

        setStart(touchStartPosition)

    }

    const handleScrollMoveAmount = (amount) => {
        setMoveAmount(amount)
    }
    const handleStartScrollCategory = (event) => {
        handleStartTouch(event.touches[0].clientX)
        if (categoryContainerRef.current) {
            setScrollLeft(categoryContainerRef.current.scrollLeft)
        }
    }

    const handleScrollCategory = (event) => {
        handleScrollMoveAmount(event.touches[0].clientX - start)
        if (categoryContainerRef.current) {
            categoryContainerRef.current.scrollLeft = scrollLeft - moveAmount

        }

    }

    const handleStartScrollcourse = (event) => {
        handleStartTouch(event.touches[0].clientX)
        if (coursesContainer.current) {
            setScrollLeft(coursesContainer.current.scrollLeft)
        }
    }


    const handleScrollCoures = (event) => {
        handleScrollMoveAmount(event.touches[0].clientX - start)
        if (coursesContainer.current) {
            coursesContainer.current.scrollLeft = scrollLeft - moveAmount
        }
    }



    return (
        <div>
            <div className='relative'>
                {/* blue section */}
                <div className="w-2/4 bg-tosca absolute top-0 right-0 -z-10 lg:w-[27%] h-[100%] ">

                </div>
                {/* header */}
                <header className='pt-4'>
                    <div className="header-top-wrapper px-8 flex items-center justify-between lg:max-w-[1049px] lg:px-0 my-0 mx-auto">
                        <h3 className="header-text font-semibold text-gray text-[1.8rem]">Nalingo</h3>
                        <div className={`${isShowMenu ? 'block' : 'hidden'} fixed inset-0 bg-white opacity-50 z-10 lg:hidden`} onTouchEnd={() => setIsShowMenu(false)}></div>
                        <nav className={`flex flex-col fixed top-0 bottom-0 z-10 left-full ${isShowMenu ? '-translate-x-full' : 'translate-x-full'} transition-transform rounded-l-[30px] w-1/2 bg-black z-20 lg:flex lg:flex-row lg:static lg:translate-x-0 lg:w-full lg:bg-transparent lg:mr-16 lg:items-center lg:justify-between`}>
                            <img src={MenuArrow} alt="arrow" className='absolute top-8 left-8 lg:hidden cursor-pointer' onTouchEnd={() => setIsShowMenu(false)} />
                            <ul className="tabs flex flex-col mt-28 lg:flex-row lg:mt-0 lg:items-center list-none gap-6">
                                <li className="tab w-4/5 bg-tosca py-1 rounded-e-xl lg:w-auto lg:bg-transparent lg:py-0">
                                    <Link className='tab-link flex items-center gap-x-4 pr-4 lg:pr-0 no-underline text-[1.2rem] text-white lg:text-yellow' to="/">
                                        <img className='lg:hidden' src={HomeIcon} alt="HomeIcon" />
                                        خانه
                                    </Link>
                                </li>
                                <li className="tab py-1 lg:py-0">
                                    <Link className='tab-link flex items-center gap-x-4 pr-4 lg:pr-0 no-underline text-[1.2rem] text-white lg:text-black' to="/courses">
                                        <img className='lg:hidden' src={CourseIcon} alt="CourseIcon" />
                                        دوره ها
                                    </Link>
                                </li>
                                <li className="tab py-1 lg:py-0">
                                    <Link className='tab-link flex items-center gap-x-4 pr-4 lg:pr-0 no-underline text-[1.2rem] text-white lg:text-black' to="/masters">
                                        <img className='lg:hidden' src={MastersIcon} alt="MastersIcon" />
                                        اساتید
                                    </Link>
                                </li>
                                <li className="tab py-1 lg:py-0">
                                    <Link className='tab-link flex items-center gap-x-4 pr-4 lg:pr-0 no-underline text-[1.2rem] text-white lg:text-black' to="/about-us">
                                        <img className='lg:hidden' src={AboutUsIcon} alt="AboutUsIcon" />
                                        درباره ما
                                    </Link>
                                </li>
                                <li className="tab py-1 lg:py-0">
                                    <Link className='tab-link flex items-center gap-x-4 pr-4 lg:pr-0 no-underline text-[1.2rem] text-white lg:text-black' to="/contact-us">
                                        <img className='lg:hidden' src={ContactUsIcon} alt="ContactUsIcon" />
                                        تماس با ما
                                    </Link>
                                </li>
                                {/* <li className="tab flex items-center gap-x-4 pr-4 lg:pr-0">
                                    <img className='lg:hidden' src="" alt="" />
                                    <Link className='tab-link no-underline text-[1.2rem] text-white lg:text-black' to="/frequently-asked-questions">راهنما</Link>
                                </li> */}
                                {Cookies.get('user_role') !== 'teacher' && (
                                    <li className="tab py-1 lg:py-0">
                                        <Link className='tab-link flex items-center gap-x-4 pr-4 lg:pr-0 no-underline text-[1.2rem] text-white lg:text-black' to="/shopping-cart">
                                            <img className='lg:hidden' src={ShoppingIcon} alt="ShoppingIcon" />
                                            سبد خرید
                                        </Link>
                                    </li>
                                )}
                            </ul>
                            <div className={`${!Cookies.get('user_data') && 'flex flex-col text-center'} m-0 mt-8 space-y-4 lg:space-y-0 lg:mt-0 lg:mr-0 lg:text-center lg:flex lg:flex-row lg:items-center lg:gap-8`}>
                                {Cookies.get("user_data") ? (
                                    <>
                                        <Link className='flex items-center gap-x-4 pr-4 lg:pr-0 lg:inline-block rounded-[2rem] lg:w-[11.3rem] lg:h-[3.8rem] border-none no-underline text-[1.2rem] font-normal text-white lg:text-black lg:bg-tosca lg:content-center' to="/userpanel">
                                            <img className='lg:hidden' src={UserPanelIcon} alt="UserPanelIcon" />
                                            پنل کاربری
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link className='signin-link no-underline text-[1.2rem] font-normal text-white lg:text-black' to="/login">ورود</Link>
                                        <Link className='signup-link rounded-[2rem] lg:w-[11.3rem] lg:h-[3.8rem] border-none no-underline text-[1.2rem] font-normal text-white lg:text-black lg:bg-tosca lg:content-center' to="/sign-up-student">ثبت نام</Link>
                                    </>
                                )}

                            </div>
                        </nav>
                        <i className='fas fa-bars w-8 h-8 content-center text-center lg:hidden' onTouchEnd={() => setIsShowMenu(true)}></i>
                    </div>
                </header>

                {/* advertisement And search */}
                <section className="header-bottom flex flex-col min-w-[20.6rem] mx-auto pt-6 lg:pt-20 lg:flex-row lg:items-center lg:max-w-7xl lg:pr-[7.3rem]">
                    <div className="header-bottom-right px-8 lg:px-0 lg:pt-20 lg:max-w-[33rem]">
                        <div className="bottom-right-content text-center">
                            <h1 className='content-title text-4xl font-bold text-black leading-[53px]'>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ </h1>
                            <p className='content-text font-medium text-xl leading-[29px] text-black mt-4 lg:mt-8'>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه </p>
                        </div>
                    </div>
                    <div className="img-header-parent w-full lg:mr-4">
                        <img src={HeaderImg} alt="image" className='w-full lg:h-[471px] object-cover' loading='lazy' />
                    </div>
                </section>
            </div>


            {/* main */}
            <main className='mt-[10rem]'>
                <div className='max-w-[1049px] px-[1.8rem] pt-[3.5rem] min-w-[18.8rem] mx-auto lg:px-0'>

                    <section className='languages'>
                        <div className="languages-header flex justify-between items-center">
                            <h2 className='font-semibold text-black text-[2rem] leading-[2.9rem]'>زبان‌ها</h2>
                            {/* <Link className='text-tosca font-normal text-base leading-[1.4rem]'>مشاهده همه&gt;&gt;</Link> */}
                        </div>
                        <div className="languages-content relative min-w-full max-w-[1049px] h-28 rounded-[15px]  mt-10 px-[1.3rem] lg:px-[2.8rem] bg-lightViolet">
                            <button onClick={() => handleScrollBtn('right')} className='w-[34px] h-[34px] bg-yellow rounded-full absolute -right-4 top-2/4 -translate-y-2/4 flex items-center justify-center'>
                                <img src={RightArrow} alt="arrow" />
                            </button>
                            <div ref={languagesContainerRef} className='languages-content-wrapper w-full h-full flex items-center gap-x-[.9rem] overflow-hidden'>
                                <div className='grid grid-cols-[minmax(120px,180px)_minmax(120px,180px)] sm:grid-cols-[minmax(150px,180px)_minmax(150px,180px)]  gap-y-[.6rem] gap-x-[.7rem] lg:flex lg:items-center lg:gap-x-[.9rem]'>
                                    <Link ref={languageScrollRef} className="language" to={`/courses-language/${'english'}`} >انگلیسی</Link>
                                    <Link className="language" to={`/courses-language/${'german'}`} >آلمانی</Link>
                                    <Link className="language" to={`/courses-language/${'spanish'}`} >اسپانیایی</Link>
                                    <Link className="language" to={`/courses-language/${'chines'}`} >چینی</Link>
                                </div>
                                <div className='grid grid-cols-[minmax(120px,180px)_minmax(120px,180px)] sm:grid-cols-[minmax(150px,180px)_minmax(150px,180px)]  gap-y-[.6rem] gap-x-[.7rem] lg:flex lg:items-center lg:gap-x-[.9rem]'>
                                    <Link className="language" to={`/courses-language/${'french'}`} >فرانسوی</Link>
                                    <Link className="language" to={`/courses-language/${'arabic'}`} >عربی</Link>
                                    <Link className="language" to={`/courses-language/${'russian'}`} >روسیه ای</Link>
                                    <Link className="language" to={`/courses-language/${'hindi'}`} >هندی</Link>
                                </div>
                                <div className='grid grid-cols-[minmax(120px,180px)_minmax(120px,180px)] sm:grid-cols-[minmax(150px,180px)_minmax(150px,180px)]  gap-y-[.6rem] gap-x-[.7rem] lg:flex lg:items-center lg:gap-x-[.9rem]'>
                                    <Link className="language" to={`/courses-language/${'japanese'}`} >ژاپنی</Link>
                                    <Link className="language" to={`/courses-language/${'portuguese'}`} >پرتغالی</Link>
                                </div>

                            </div>
                            <button onClick={() => handleScrollBtn('left')} className='w-[34px] h-[34px] bg-yellow rounded-full absolute -left-4 top-2/4 -translate-y-2/4 flex items-center justify-center'>
                                <img src={LeftArrow} alt="arrow" />
                            </button>
                        </div>
                    </section>

                    <section className='category-courses pt-[3.5rem]'>
                        <div className="category-courses-heaeder languages-header flex justify-between items-center">
                            <h2 className='font-semibold text-black text-[2rem] leading-[2.9rem]'>دسته بندی دوره ها</h2>
                            {/* <Link className='text-tosca font-normal text-base leading-[1.4rem]' href="#">مشاهده همه&gt;&gt;</Link> */}
                        </div>
                        <div ref={categoryContainerRef} onTouchStart={handleStartScrollCategory} onTouchMove={handleScrollCategory} className='category-courses-wrapper overflow-hidden mt-6 lg:mt-10 lg:overflow-visible'>
                            <div className="flex items-center gap-x-6 h-[10.7rem] lg:grid lg:grid-cols-[minmax(50px,239px)_minmax(50px,239px)_minmax(50px,239px)_minmax(50px,239px)] lg:justify-between lg:gap-y-[1.2rem] lg:gap-x-0 lg:h-full">
                                {categories.map((item, index) => (

                                    <div key={index} className='courses-content'>
                                        <div className='course-content-img'></div>
                                        <div className="courses-content-info">
                                            <Link className='content-info-title hover:underline' to={`/courses?filter=${item.en}`}>دوره {item.fa}</Link>
                                        </div>
                                    </div>
                                ))}

                            </div>
                        </div>
                        {/* <div className='circles flex items-center justify-center gap-[.3rem] mt-[.7rem] lg:hidden'>
                            {Array.from({ length: numberOfCircle }, (_, index) => (
                                <span key={index} className='circle'></span>

                            ))}

                        </div> */}
                    </section>
                    <section className="recent-courses text-black pt-[5.5rem] space-y-2">
                        <h2 className="recent-courses-title">دوره های اخیر</h2>
                        {/* <div className='mt-10 flex overflow-hidden lg:overflow-visible'> */}
                        <div
                            ref={coursesContainer}
                            onTouchStart={handleStartScrollcourse}
                            onTouchMove={handleScrollCoures}
                            className="flex overflow-x-hidden lg:flex-wrap gap-4 px-1 pb-2 lg:gap-x-[3.2rem] lg:overflow-visible"
                        >
                            {responseCourses?.map((course, index) => (
                                <div
                                    key={index}
                                    className="min-w-[210px] max-w-[280px] lg:min-w-[30%] bg-white rounded-xl shadow-md p-4 flex flex-col justify-between"
                                >
                                    {/* تصویر دوره */}
                                    <div className="rounded-lg overflow-hidden mb-3">
                                        <img
                                            className="w-full h-32 object-cover rounded-md border"
                                            src={CourseImg}
                                            alt="image"
                                            loading="lazy"
                                            style={{ borderColor: '#D9D9D9' }}
                                        />
                                    </div>

                                    {/* زبان و سطح */}
                                    <div className="mb-2 text-sm space-y-1 text-[#232323]">
                                        <p>
                                            <span className="font-semibold text-[#6EDAD6]">زبان:</span> {course.language}
                                        </p>
                                        <p>
                                            <span className="font-semibold text-[#6EDAD6]">سطح:</span> {course.level}
                                        </p>
                                    </div>

                                    {/* نام دوره */}
                                    <p className="text-[15px] font-medium line-clamp-2 h-[45px] mb-2 text-[#232323]">
                                        {course.courseName}
                                    </p>

                                    {/* قیمت و دکمه */}
                                    <div className="flex items-center justify-between text-sm font-medium mb-2">
                                        <p className="text-[#F5C92B]">{course.price} تومان</p>
                                        <Link
                                            to={`/courses/single-course/${course.courseUUID}`}
                                            className="hover:underline text-[#05369E]"
                                        >
                                            مشاهده دوره
                                        </Link>
                                    </div>

                                    {/* استاد */}
                                    <div className="text-right text-xs mt-auto pt-2 border-t text-[#6E6E6E]" style={{ borderColor: '#D9D9D9' }}>
                                        استاد {course.Teacher.teacherName}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* </div> */}
                    </section>
                    {/* <div className='circles flex items-center justify-center gap-[.3rem] mt-[.7rem] lg:hidden'>
                        <span className='circle'></span>
                        <span className='circle'></span>
                        <span className='circle'></span>
                        <span className='circle'></span>
                    </div> */}

                    <section className='best-teachers pt-10 lg:pt-28 text-black space-y-4'>
                        <h2 className="teachers-title">اساتید برجسته</h2>
                        <div className="teachers-contents flex flex-col items-start lg:flex-row lg:items-center lg:flex-wrap lg:gap-x-[2.8rem]">
                            {responseTeachers.map((teacher, index) => (
                                <div key={index} className="teachers-content">
                                    <div className="teacher-parent-picture w-[228px] h-[342px] rounded-2xl overflow-hidden">
                                        <img className='w-full h-full object-cover' loading='lazy' src={teacher.teacherPhoto} alt="teacherIMG" />
                                    </div>
                                    <div className="teacher-info">
                                        <h3 className="teacher-number">استاد شماره {index + 1}</h3>
                                        <p className="teacher-description">استاد {teacher.teacherName}</p>
                                        <Link to={`/masters/single-master/${teacher.teacherUUID}`} className="coursesOfTeacher">مشاهده دوره ها</Link>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </section>
                    <section className="about-us text-black mt-36">
                        <p className="about-us-title text-yellow font-bold text-xl leading-[28.6px]">درباره ما</p>
                        <AboutUs />
                    </section>

                    <section className="parent-video relative mt-60 lg:mt-40">
                        <img src={VideoAbout} alt="image" loading='lazy' className="parent-video-video w-4/5 mx-auto lg:w-[503px] lg:mx-0 rounded-[15px]" />
                        <img src={PictureAbout} alt="image" loading='lazy' className="parent-video-picture rounded-[15px] absolute left-0 -top-[155px] lg:-top-[60px] -z-10" />
                    </section>

                    <section className='pt-20 lg:pt-32'>
                        <Offer />
                    </section>
                </div>
            </main>
            <footer className='lg:pb-6 pt-20 text'>
                <Footer />

            </footer>
        </div>

    )
}
