import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import CourseImg from '../assets/Images/Course.jpg'
import '../assets/Styles/Courses.css'

export default function Courses(props) {
    const [isShowLoadMore, setIsShowLoadMore] = useState(true)
    const [minimumCourses, setMinimumCourses] = useState(12)

    const isMobile = () => window.innerWidth <= 640

    useEffect(() => {
        const updateCoursesCount = () => {
            if (window.innerWidth >= 1024) {
                setMinimumCourses(12)
            } else if (window.innerWidth <= 640) {
                setMinimumCourses(8)
            } else {
                setMinimumCourses(10)
            }
        }

        updateCoursesCount()
        window.addEventListener('resize', updateCoursesCount)
        return () => window.removeEventListener('resize', updateCoursesCount)
    }, [])

    const handleLoadMore = () => {
        setIsShowLoadMore(false)
        setMinimumCourses(props.filterType.length)
    }

    const visibleCourses = props.filterType.slice(0, minimumCourses)

    return (
        <div>
            {props.filterType.length !== 0 ? (
                <div
                    ref={props.coursesContainer}
                    onTouchStart={props.handleStartScrollcourse}
                    onTouchMove={props.handleScrollCoures}
                    className="mt-10 overflow-hidden lg:overflow-visible"
                >
                    <div className="grid grid-cols-2 lg:grid-cols-3 lg:gap-x-8 gap-x-4 gap-y-4">
                        {visibleCourses.map((course, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl shadow-md p-4 flex flex-col justify-between"
                            >
                                {/* تصویر دوره */}
                                <div className="rounded-lg overflow-hidden mb-3">
                                    <img
                                        className="w-full h-32 object-cover rounded-md border border-[#D9D9D9]"
                                        src={CourseImg}
                                        alt="course"
                                        loading="lazy"
                                        style={{ borderColor: '#D9D9D9' }} // gray2 برای حاشیه تصویر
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

                                {/* نام دوره */}
                                <p
                                    className="text-[15px] font-medium line-clamp-2 h-[45px] mb-2"
                                    style={{ color: '#232323' /* black */ }}
                                >
                                    {course.courseName}
                                </p>

                                {/* قیمت و دکمه */}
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


                </div>
            ) : (
                <p className="text-center mt-8 text-red">در حال حاضر دوره‌ای موجود نیست</p>
            )}

            {isMobile() && props.filterType.length > minimumCourses && isShowLoadMore && (
                <div className="text-center mt-12 lg:hidden">
                    <button
                        onClick={handleLoadMore}
                        className="text-black bg-tosca rounded-[20px] font-bold text-[14px] w-[130px] h-[30px]"
                    >
                        بارگزاری بیشتر
                    </button>
                </div>
            )}
        </div>
    );
}
