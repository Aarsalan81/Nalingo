import React, { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

//// components
import Search from '../Components/Search'
import Header from '../Components/Header'
import Teachers from '../Components/Teachers'
import Offer from '../Components/Offer'
import Footer from '../Components/Footer'
//// files
import FilterIcon from '../assets/Icons/Filter.svg'
import SingleMaster from './SingleMaster'
// import '../assets/Styles/masters.css'

export default function Masters() {

    

    return (
        <div>
            <Header />
            <section className="top-page px-6 lg:py-12 lg:px-0 min-w-[330px] lg:max-w-[1054px] lg:mx-auto mt-8">
                <div className="top-page-wrapper bg-tosca rounded-[15px] px-6 py-10">
                    <div className="bottom-header space-y-4 text-black text-center max-w-[510px] lg:mx-auto">
                        <h1 className="title-page font-bold text-2xl lg:text-[30px]">اساتید برجسته نالینگو</h1>
                        <p className="name-page font-semibold">خانه &gt; اساتید</p>
                    </div>
                </div>
            </section>
            <main>
                <div className="main-wrapper px-6 my-10 lg:px-0 max-w-[1050px] lg:mx-auto">
                    <section className="masters-section">
                        {/* <div className="filter-category-phone flex items-center justify-between text-black font-normal lg:hidden">
                            <p className="filter-category-text">فیلتر دسته بندی</p>
                            <button className='filter-button bg-filtercolor w-[45px] h-[35px] rounded-[5px]'>
                                <img src={FilterIcon} alt="filter" className='mx-auto' />
                            </button>
                        </div> */}
                        {/* <div style={{ display: window.innerWidth >= 1024 ? 'flex' : 'none' }} className="properties">
                            <div className="property">
                                <div className='property-img'></div>
                                <div className="property-content">
                                    <h3 className="property-title">ویژگی شماره یک </h3>
                                    <p className="property-text">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از  </p>
                                </div>
                            </div>
                            <div className="property">
                                <div className='property-img'></div>
                                <div className="property-content">
                                    <h3 className="property-title">ویژگی شماره یک </h3>
                                    <p className="property-text">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از  </p>
                                </div>
                            </div>
                            <div className="property">
                                <div className='property-img'></div>
                                <div className="property-content">
                                    <h3 className="property-title">ویژگی شماره یک </h3>
                                    <p className="property-text">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از  </p>
                                </div>
                            </div>
                            <div className="property">
                                <div className='property-img'></div>
                                <div className="property-content">
                                    <h3 className="property-title">ویژگی شماره یک </h3>
                                    <p className="property-text">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از  </p>
                                </div>
                            </div>
                        </div> */}
                        <Teachers />
                    </section>
                    {/* offer */}
                    <section className='pt-20 lg:pt-32 lg:hidden'>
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
