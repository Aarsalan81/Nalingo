import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import axios from 'axios'
import Cookies from 'js-cookie'

import CoursesIcon from '../../../assets/Icons/Mycourses-Icon.svg'
import CourseImg from '../../../assets/Images/Course.jpg'
import Stars from '../../../assets/Images/Stars.svg'
import SesionIcon from '../../../assets/Icons/sesion.svg'
import ClockIcon from '../../../assets/Icons/Clock.svg'
import TeacherImg from '../../../assets/Images/Teacher.jpg'
import RightArrowIcon from '../../../assets/Icons/Menu-Arrow-Black.svg'
import '../../../assets/Styles/Courses.css'

export default function MycoursesPage(props) {
    const [courses, setCourses] = useState([])
    const [numberOfCourses, setNumberOfCourses] = useState(0)

    useEffect(() => {
        const token = Cookies.get('user_data')
        axios.get('https://api.nalingo.com/api/students/my-courses', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            setCourses(res.data.enrollments)
            setNumberOfCourses(res.data.enrollments.length)
        }).catch(err => {
            alert(err.response?.data?.message)
        })
    }, [])

    const location = useLocation()

    return (
        <>
            <div className={`${props.courses ? 'block' : 'hidden'} py-4 lg:${location.pathname === '/userpanel/my-courses' && 'block'}`}>
                <img className='lg:hidden' src={RightArrowIcon} alt="arrow" onClick={() => props.setCourses(false)} />

                <div className='flex items-center gap-x-2 text-black font-normal text-xl mt-4 lg:mt-0'>
                    <h2>مجموع دوره ها : {numberOfCourses}</h2>
                </div>
                <hr className='border-2 border-lightViolet' />
                <div className="mt-6 grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-4">
                    {courses.map((course, index) => (
                        <div
                            key={index}
                            className="flex flex-col justify-between self-start bg-white rounded-xl p-4 shadow-md"
                        >
                            {/* تصویر دوره */}
                            <div className="parent-course-img rounded-lg overflow-hidden border border-[#D9D9D9] mb-3">
                                <img
                                    className="course-img w-full h-32 object-cover rounded-md"
                                    src={CourseImg}
                                    alt="image"
                                    loading="lazy"
                                />
                            </div>

                            {/* نام دوره */}
                            <p
                                className="course-description text-[15px] font-semibold mb-3 line-clamp-2"
                                style={{ color: '#232323' }} // black
                            >
                                {course.Course.courseName}
                            </p>

                            {/* قیمت و لینک */}
                            <div className="flex items-center justify-between text-sm font-medium mb-2">
                                <p style={{ color: '#F5C92B' /* yellow */ }}>{course.Course.price} تومان</p>
                                <Link
                                    className=" hover:underline"
                                    to={`/courses/single-course/${course.Course.courseUUID}`}
                                    style={{ color: '#05369E' /* blue */ }}
                                >
                                    مشاهده دوره
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

            </div>

        </>
    )
}
