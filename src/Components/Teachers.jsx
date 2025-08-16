import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

export default function Teachers() {
    const [teachers, setTeachers] = useState([])
    const [isShowLoadMore, setIsShowLoadMore] = useState(true)
    const [visibleCount, setVisibleCount] = useState(8)

    const isMobile = () => window.innerWidth <= 640

    useEffect(() => {
        const fetchTeachers = async () => {
            try {
                const res = await axios.get("https://api.nalingo.com/api/teachers")
                setTeachers(res.data.teachers)
            } catch (err) {
                console.error(err.response?.data || err.message)
            }
        }

        const setInitialVisibleCount = () => {
            if (window.innerWidth >= 1024) {
                setVisibleCount(8)
            } else if (window.innerWidth <= 640) {
                setVisibleCount(4)
            } else {
                setVisibleCount(6)
            }
        }

        fetchTeachers()
        setInitialVisibleCount()
        window.addEventListener('resize', setInitialVisibleCount)

        return () => window.removeEventListener('resize', setInitialVisibleCount)
    }, [])

    const handleLoadMore = () => {
        setIsShowLoadMore(false)
        setVisibleCount(teachers.length)
    }

    const visibleTeachers = teachers.slice(0, visibleCount)

    return (
        <div>
            <div className="teachers-contents flex flex-col items-start mt-8 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-[2.8rem] lg:pt-14">
                {visibleTeachers.map((teacher, index) => (
                    <div key={teacher.teacherUUID || index} className="teachers-content">
                        <div className="teacher-parent-picture w-[228px] h-[342px] rounded-2xl overflow-hidden">
                            <img
                                src={teacher.teacherPhoto}
                                loading="lazy"
                                className="w-full h-full object-cover"
                                alt={`teacher-${index}`}
                            />
                        </div>
                        <div className="teacher-info">
                            <h3 className="teacher-number">استاد شماره {index + 1}</h3>
                            <p className="teacher-description">استاد {teacher.teacherName}</p>
                            <Link
                                to={`/masters/single-master/${teacher.teacherUUID}`}
                                className="coursesOfTeacher"
                            >
                                مشاهده دوره‌ها
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {isMobile() && isShowLoadMore && visibleCount < teachers.length && (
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
