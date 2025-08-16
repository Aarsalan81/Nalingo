import React from 'react'
import Header from '../Components/Header'
import AboutUs from '../Components/AboutUs'
import VideoAbout from '../assets/Images/video-picture.jpg'
import PictureAbout from '../assets/Images/about-us-IMG.jpg'
import Footer from '../Components/Footer'
import '../assets/Styles/AboutUsPage.css'

function AboutUsPage() {
    return (
        <div>
            <Header />
            <section className="top-page px-6 lg:py-12 lg:px-0 min-w-[330px] lg:max-w-[1054px] lg:mx-auto mt-8">
                <div className="top-page-wrapper bg-tosca rounded-[15px] px-6 py-10">
                    <div className="bottom-header space-y-4 text-black text-center max-w-[510px] lg:mx-auto">
                        <h1 className="title-page font-bold text-2xl lg:text-[30px]">درباره ما</h1>
                        <p className="name-page font-semibold">خانه &gt; درباره ما</p>
                    </div>
                </div>
            </section>
            <main>
                <div className="main-wrapper px-6 lg:px-0 lg:max-w-[1050px] lg:mx-auto">
                    <section className="about-us text-black mt-20">
                        <p className="about-us-title text-yellow font-bold text-xl leading-[28.6px] lg:hidden">درباره ما</p>
                        <AboutUs />
                    </section>
                    <div className="properties">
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
                    </div>
                    <section className="parent-video relative mt-60 lg:mt-40 lg:mb-16">
                        <img src={VideoAbout} alt="image" loading='lazy' className="parent-video-video w-4/5 mx-auto lg:w-[503px] lg:mx-0 rounded-[15px]" />
                        <img src={PictureAbout} alt="image" loading='lazy' className="parent-video-picture rounded-[15px] absolute left-0 -top-[155px] lg:-top-[60px] -z-10" />
                    </section>
                </div>
            </main>
            <footer className='lg:pb-6 pt-20 text-black'>
                <Footer />
            </footer>
        </div>
    )
}

export default AboutUsPage