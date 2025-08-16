import React, { useEffect, useState } from 'react'

import TriangleIcon from '../../../assets/Icons/Triangle-Icon.svg'
import axios from 'axios'
import Cookies from 'js-cookie'


export default function StudentsOfTeacher() {
    const [students, setStudents] = useState([])

    const getData = async () => {
        const token = Cookies.get('user_data')
        const res = await axios.get("https://api.nalingo.com/api/teachers/student", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        const newList = res.data.students
        const updateNewList = []
        for(let item of newList){
            updateNewList.push({...item, isOpen: false})
        }
        setStudents(updateNewList)
    }

    useEffect(() => {
        try {
            getData()

        } catch (err) {
            alert(err.response?.data?.message)
        }

    }, [])

    const handleShowTable = indx => {
        setStudents(prev => prev.map((st, i) =>  i === indx ? { ...st, isOpen: !st.isOpen } : st))
    }

    return (
        <>
            <div className='text-2xl'>
                <div className='flex items-center justify-between mb-4'>
                    <h1>دانشجویان</h1>
                </div>
                <hr />
                <section className='pt-10'>
                    {students.map((st, index) => (
                        <div key={index}>
                            <table className='table border-separate border-spacing-x-16 border-spacing-y-4'>
                                <thead>
                                    <tr>
                                        <th className='font-normal text-right'>نام دوره</th>
                                        <th className='font-normal'>تعداد دانشجو</th>
                                        <th className='font-normal'>جزییات بیشتر</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className='max-w-40'>{st.courseName}</td>
                                        <td className='text-center'>{st.students.length}</td>
                                        <td className='text-center'>
                                            <button className='bg-tosca rounded-lg w-11 h-11' onClick={() => handleShowTable(index)}>
                                                <img className={`mx-auto ${!st.isOpen ? 'rotate-0' : 'rotate-180'} transition`} src={TriangleIcon} alt="arrow" />
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <table className={`${!st.isOpen ? 'hidden' : 'table'} border-separate border-spacing-x-16 border-spacing-y-4`}>
                                <thead>
                                    <tr>
                                        <th className='font-normal'>نام دانشجو</th>
                                        <th className='font-normal'>نام خانوادگی</th>
                                        <th className='font-normal'>سن</th>
                                        <th className='font-normal'>جنسیت</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {st.students.map((student, index) => (
                                        <tr key={index}>
                                            <td className='text-center'>{student.User.firstName}</td>
                                            <td className='text-center'>{student.User.lastName}</td>
                                            <td className='text-center'>{student.User.age}</td>
                                            <td className='text-center'>{student.User.gender === 'men' ? 'مرد' : 'زن'}</td>

                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <hr />
                        </div>
                    ))}
                </section>
            </div>
        </>
    )
}