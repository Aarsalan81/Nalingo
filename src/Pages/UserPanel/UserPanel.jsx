import React, { useEffect, useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Cookies from 'js-cookie'
import { Navigate } from 'react-router-dom'

import ProfileIMG from '../../assets/Images/profile-img.jpg'
import ProfileIcon from '../../assets/Icons/Profile-Icon.svg'
import HomeIcon from '../../assets/Icons/Home-Icon.svg'
import CoursesIcon from '../../assets/Icons/Mycourses-Icon.svg'
import RightArrowIcon from '../../assets/Icons/Menu-Arrow-Black.svg'
import StudentProfile from './Sudent/StudentProfile'
import MyCoursesPage from './Sudent/MycoursesPage'
import TeacherProfile from './Teacher/TeacherProfile'
import TeacherCourses from './Teacher/TeacherCourses'
import AccountingIcon from '../../assets/Icons/Accounting.svg'
import TeacherAccounting from './Teacher/TeacherAccounting'
import StudentsIcon from '../../assets/Icons/Student-Icon.svg'
import StudentsOfTeacher from './Teacher/StudentsOfTeacher'
import PageLoader from '../../Components/PageLoader'

export default function UserPanel() {
    const navigate = useNavigate()

    const [profile, setProfile] = useState(false)
    const [courses, setCourses] = useState(false)
    const [role, setRole] = useState('')
    const [isDesktop, setIsDesktop] = useState(true)
    const [isSuccess, setIsSuccess] = useState(false)
    const [teacherfullName, setTeacherFullName] = useState('')
    const [studentFullName, setStudentFullName] = useState('')
    const [teacherProfile, setTeacherProfile] = useState(null)
    const [pageOfUserPanel, setPageOfUserPanel] = useState('')

    useEffect(() => {
        getData()
        const handleResize = () => {
            if (window.innerWidth > 1024) {
                setPageOfUserPanel('profile')
            } else {
                setPageOfUserPanel('')
            }
        }

        window.addEventListener('resize', handleResize)

        handleResize()

        return () => window.removeEventListener('resize', handleResize)
    }, [])

    useEffect(() => {
        if (isSuccess) {
            getData()
            setIsSuccess(false)
        }
    }, [isSuccess])

    const getData = () => {
        const token = Cookies.get('user_data')
        const userType = Cookies.get("user_role")
        setRole(userType)
        if (userType === 'teacher' && window.innerWidth < 1024) {
            setIsDesktop(false)
        }

        userType === 'teacher' ? axios.get('https://api.nalingo.com/api/teachers/profile', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            setTeacherFullName(res.data.teacherDetail.teacherName)
        }).catch(err => {
            alert(err.response?.data?.message)
        }) :
            axios.get('https://api.nalingo.com/api/auth/profile', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }).then(res => {
                setStudentFullName(res.data.userDetail.firstName + ' ' + res.data.userDetail.lastName)
            }).catch(err => {
                alert(err.response?.data?.message)
            })
    }

    const profileNavigate = () => {
        setProfile(true)
        navigate('/userpanel/profile')
    }

    const coursesNavigate = () => {
        setCourses(true)
        role === 'teacher' ? navigate('/userpanel/teacher-courses') : navigate('/userpanel/my-courses')
    }

    const studentsNavigate = () => {
        navigate('/userpanel/students-of-teacher')
    }

    const handleExitAccount = () => {
        Cookies.remove("user_data")
        Cookies.remove("user_role")
        Cookies.remove("user_UUID")
        navigate('/')
    }

    if (!isDesktop) return (
        <h1 className='text-center text-xl h-screen content-center font-bold'>لطفا با دسکتاپ وارد شوید</h1>
    )

    return (
        <>
            <div className='lg:flex'>

                <nav className={`navbar bg-panel-menu shadow-sm w-[65%] fixed top-0 bottom-0 left-[35%] z-10 ${profile || courses ? 'translate-x-full' : 'translate-x-0'} transition-all lg:static lg:w-1/4 lg:translate-x-0`}>
                    <div className='py-8 px-6 space-y-14'>
                        <div className='flex items-center gap-x-4 font-normal text-lg'>
                            {role === 'teacher' && (
                                <div className='w-[60px] h-[60px] rounded-full overflow-hidden'>
                                    <img className='w-full h-full' src={teacherProfile ? teacherProfile : ProfileIMG} alt="profile" />
                                </div>
                            )}
                            <h1>
                                {role === 'teacher'
                                    ? teacherfullName
                                    : role === 'student' && studentFullName?.[0] && studentFullName?.[1]
                                        ? studentFullName
                                        : ''}
                            </h1>

                        </div>
                        <ul className='space-y-6'>
                            <li className={`flex items-center gap-x-4 p-2 rounded-[30px] font-normal text-xl ${location.pathname.includes('profile') && 'bg-lightViolet'} lg:cursor-pointer lg:hover:bg-tosca lg:transition-colors`} onClick={profileNavigate}>
                                <img src={ProfileIcon} alt="profile" />
                                <p>پروفایل</p>
                            </li>
                            <li className='flex items-center gap-x-4 p-2 rounded-[30px] font-normal text-xl lg:cursor-pointer lg:hover:bg-tosca lg:transition-colors' onClick={() => navigate('/')}>
                                <img src={HomeIcon} alt="home" />
                                <p>خانه</p>
                            </li>
                            <li className={`flex items-center gap-x-4 p-2 rounded-[30px] font-normal text-xl ${location.pathname.includes('courses') && 'bg-lightViolet'} lg:cursor-pointer lg:hover:bg-tosca lg:transition-colors`} onClick={coursesNavigate}>
                                <img src={CoursesIcon} alt="courses" />
                                <p>دوره های من</p>
                            </li>
                            {role === 'teacher' &&
                                <>
                                    <li className={`flex items-center gap-x-4 p-2 rounded-[30px] font-normal text-xl ${location.pathname.includes('accounting') && 'bg-lightViolet'} lg:cursor-pointer lg:hover:bg-tosca`} lg:transition-colors onClick={() => navigate('/userpanel/teacher-accounting')}>
                                        <img src={AccountingIcon} alt="accounting" />
                                        <p>حسابداری</p>
                                    </li>
                                    <li className={`flex items-center gap-x-4 p-2 rounded-[30px] font-normal text-xl ${location.pathname.includes('students') && 'bg-lightViolet'} lg:cursor-pointer lg:hover:bg-tosca`} lg:transition-colors onClick={() => navigate('/userpanel/students-of-teacher')}>
                                        <img src={StudentsIcon} alt="accounting" />
                                        <p>دانشجویان</p>
                                    </li>
                                </>
                            }
                            <li className='flex items-center gap-x-4 p-2 rounded-[30px] font-normal text-xl bg-orange lg:cursor-pointer lg:hover:bg-yellow lg:transition-colors' onClick={handleExitAccount}>
                                <img src={RightArrowIcon} alt="exit-account" />
                                <p>خروج از حساب</p>
                            </li>
                        </ul>
                    </div>
                </nav>
                <main className='relative bg-gray h-screen py-4 px-6 lg:w-3/4 lg:py-8 lg:overflow-y-auto'>
                    <Routes>

                        {role === 'student' && (
                            <>
                                <Route path='profile' element={<StudentProfile profile={profile} setProfile={setProfile} setIsSuccess={setIsSuccess} />} />
                                <Route path='my-courses' element={<MyCoursesPage courses={courses} setCourses={setCourses} />} />
                                <Route path='*' element={<Navigate to="profile" />} />
                            </>
                        )}
                        {role === 'teacher' && (
                            <>
                                <Route path='profile' element={<TeacherProfile setIsSuccess={setIsSuccess} setTeacherProfile={setTeacherProfile} profile={profile} setProfile={setProfile} />} />
                                <Route path='teacher-courses' element={<TeacherCourses courses={courses} setCourses={setCourses} />} />
                                <Route path='teacher-accounting' element={<TeacherAccounting />} />
                                <Route path='students-of-teacher' element={<StudentsOfTeacher />} />
                                <Route path='*' element={<Navigate to="profile" />} />
                            </>
                        )}


                    </Routes>
                </main>
            </div >

        </>
    )
}
// 