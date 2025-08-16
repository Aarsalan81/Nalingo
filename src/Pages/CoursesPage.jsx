import React, { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useSearchParams } from 'react-router-dom';

//// components
import Header from '../Components/Header'
import Courses from '../Components/Courses'
import Offer from '../Components/Offer'
import Footer from '../Components/Footer'

//// files
import FilterIcon from '../assets/Icons/Filter.svg'

export default function CoursesPage() {

    const [searchParams] = useSearchParams();
    const filterFromHome = searchParams.get('filter');


    const [listCourses, setListCourses] = useState([])
    const [filterType, setFilterType] = useState([])
    const [showModal, setShowModal] = useState(false)
    const [filterName, setfilterName] = useState('all')

    useEffect(() => {
        axios.get("https://api.nalingo.com/api/courses")
            .then(res => {
                setListCourses(res.data.courses)
                setFilterType(res.data.courses)

                if (filterFromHome && filterFromHome !== 'all') {
                    const filtered = res.data.courses.filter(course => course.skillType === filterFromHome);
                    setFilterType(filtered);
                    setfilterName(filterFromHome);
                }
            }).catch(err => {
                alert(err.response?.data)
            })

    }, [])

    const handleFilter = type => {
        console.log(listCourses)
        if (type !== 'all') {
            const filtered = listCourses.filter(course => course.skillType === type)
            setFilterType(filtered)
            setfilterName(type)
        } else {
            setFilterType([...listCourses])
            setfilterName(type)
        }
        setShowModal(false)
    }
    return (
        <div>
            <Header />
            <section className="top-page px-6 lg:py-12 lg:px-0 min-w-[330px] lg:max-w-[1054px] lg:mx-auto mt-8">
                <div className="top-page-wrapper bg-tosca rounded-[15px] px-6 py-10">
                    <div className="bottom-header space-y-4 text-black text-center max-w-[510px] lg:mx-auto">
                        <h1 className="title-page font-bold text-2xl lg:text-[30px]">دوره های آموزشی</h1>
                        <p className="name-page font-semibold">خانه &gt; دوره ها</p>
                    </div>
                </div>
            </section>
            <main>
                <div className="main-wrapper px-6 my-10 lg:px-0 max-w-[1050px] lg:mx-auto">
                    <section className="courses-section">
                        {/* موبایل */}
                        <div className="filter-category-phone flex items-center justify-between text-black font-normal lg:hidden">
                            <p className="filter-category-text">فیلتر دسته بندی</p>
                            <button onClick={() => setShowModal(true)} className='filter-button bg-filtercolor w-[45px] h-[35px] rounded-[5px]'>
                                <img src={FilterIcon} alt="filter" className='mx-auto' />
                            </button>
                        </div>

                        {/* دسکتاپ */}
                        <div className="filter-category-desktop hidden lg:flex justify-center gap-x-2">
                            <button onClick={() => handleFilter('all')} className={`${filterName === 'all' && 'text-yellow'}`}>همه</button> |
                            <button onClick={() => handleFilter('grammar')} className={`${filterName === 'grammar' && 'text-yellow'}`}>دوره گرامر</button> |
                            <button onClick={() => handleFilter('speaking')} className={`${filterName === 'speaking' && 'text-yellow'}`}>دوره مکالمه</button> |
                            <button onClick={() => handleFilter('writing')} className={`${filterName === 'writing' && 'text-yellow'}`}>دوره رایتینگ</button> |
                            <button onClick={() => handleFilter('fullSkill')} className={`${filterName === 'fullSkill' && 'text-yellow'}`}>دوره جامع</button> |
                            <button onClick={() => handleFilter('listening')} className={`${filterName === 'listening' && 'text-yellow'}`}>دوره شنیداری</button> |
                            <button onClick={() => handleFilter('reading')} className={`${filterName === 'reading' && 'text-yellow'}`}>دوره ترجمه</button>
                        </div>

                        <Courses filterType={filterType} />

                        {/* مدال فیلتر نسخه موبایل */}
                        {showModal && (
                            <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center">
                                <div className="bg-white rounded-[15px] p-6 w-[90%] max-w-[340px] shadow-lg relative text-black">
                                    <h3 className="text-lg font-bold text-center mb-4">فیلتر دسته بندی</h3>
                                    <ul className="space-y-4 text-center">
                                        <li><button onClick={() => handleFilter('all')} className={`w-full py-2 rounded bg-tosca hover:bg-yellow ${filterName === 'all' && 'bg-yellow'}`}>همه</button></li>
                                        <li><button onClick={() => handleFilter('grammar')} className={`w-full py-2 rounded bg-tosca hover:bg-yellow ${filterName === 'grammar' && 'bg-yellow'}`}>گرامر</button></li>
                                        <li><button onClick={() => handleFilter('speaking')} className={`w-full py-2 rounded bg-tosca hover:bg-yellow ${filterName === 'speaking' && 'bg-yellow'}`}>مکالمه</button></li>
                                        <li><button onClick={() => handleFilter('writing')} className={`w-full py-2 rounded bg-tosca hover:bg-yellow ${filterName === 'writing' && 'bg-yellow'}`}>رایتینگ</button></li>
                                        <li><button onClick={() => handleFilter('fullSkill')} className={`w-full py-2 rounded bg-tosca hover:bg-yellow ${filterName === 'fullSkill' && 'bg-yellow'}`}>دوره جامع</button></li>
                                        <li><button onClick={() => handleFilter('listening')} className={`w-full py-2 rounded bg-tosca hover:bg-yellow ${filterName === 'listening' && 'bg-yellow'}`}>شنیداری</button></li>
                                        <li><button onClick={() => handleFilter('reading')} className={`w-full py-2 rounded bg-tosca hover:bg-yellow ${filterName === 'reading' && 'bg-yellow'}`}>ترجمه</button></li>
                                    </ul>
                                    <button onClick={() => setShowModal(false)} className="absolute top-2 left-2 text-gray-500 hover:text-red-500 text-lg">✕</button>
                                </div>
                            </div>
                        )}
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

