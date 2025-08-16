import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import axios from 'axios'
import { useParams, Link } from 'react-router-dom'

import CourseImg from '../assets/Images/Course.jpg'
import SesionIcon from '../assets/Icons/sesion.svg'
import ClockIcon from '../assets/Icons/Clock.svg'

export default function FilterCoursesByLanguage() {

    const { language } = useParams()

    const [response, setResponse] = useState(null)
    useEffect(() => {
        axios.get(`https://api.nalingo.com/api/courses/language/${language}`)
            .then(res => {
                setResponse(res.data.filteredCourses)
            })
            .catch(err => {
                alert(err.response?.data?.message)
            })
    }, [])

    return (
        <div>
            <Header />
            <section className='px-6 my-10 lg:px-0 max-w-[1050px] lg:mx-auto'>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-4">
                    {response?.map((course, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-md p-4 flex flex-col justify-between"
                        >
                            {/* تصویر دوره */}
                            <div className="rounded-lg overflow-hidden mb-3 border border-[#D9D9D9]">
                                <img
                                    className="w-full h-32 object-cover rounded-md"
                                    src={CourseImg}
                                    alt="image"
                                    loading="lazy"
                                />
                            </div>

                            {/* هدر دوره */}
                            <div className="mb-2 text-sm space-y-1" style={{ color: '#232323' /* black */ }}>
                                <p>
                                    <span className="font-semibold" style={{ color: '#6EDAD6' /* tosca */ }}>
                                        زبان:
                                    </span>{' '}
                                    {course.language}
                                </p>
                                <p>
                                    <span className="font-semibold" style={{ color: '#6EDAD6' /* tosca */ }}>
                                        سطح:
                                    </span>{' '}
                                    {course.level}
                                </p>
                            </div>

                            {/* توضیحات دوره */}
                            <p
                                className="text-[15px] font-medium line-clamp-2 h-[45px] mb-2"
                                style={{ color: '#232323' /* black */ }}
                            >
                                {course.courseName}
                            </p>

                            {/* قیمت و لینک مشاهده دوره */}
                            <div className="flex items-center justify-between text-sm font-medium mb-2">
                                <p style={{ color: '#F5C92B' /* yellow */ }}>{course.price} تومان</p>
                                <Link
                                    to={`/courses/single-course/${course.courseUUID}`}
                                    className="hover:underline"
                                    style={{ color: '#05369E' /* blue */ }}
                                >
                                    مشاهده دوره
                                </Link>
                            </div>

                            {/* نام استاد */}
                            <div
                                className="text-right text-xs mt-auto pt-2 border-t"
                                style={{ color: '#6E6E6E', borderColor: '#D9D9D9' /* gray2 */ }}
                            >
                                استاد {course.Teacher.teacherName}
                            </div>
                        </div>
                    ))}
                </div>


            </section>
        </div>
    )
}
