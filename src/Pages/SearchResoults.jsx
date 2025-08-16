import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Search from '../Components/Search'
import Courses from '../Components/Courses'
import Offer from '../Components/Offer'
import Footer from '../Components/Footer'

function SearchResoults() {
    const [isLarg , setIsLarg] = useState(true)
    useEffect(() => {
        if(innerWidth >= 1024) {
            setIsLarg(true)
        }else{
            setIsLarg(false)
        }
        console.log(isLarg)
    },[innerWidth])

    return (
        <div>
            <Header />
            <section className="top-page px-6 lg:py-12 lg:px-0 min-w-[330px] lg:max-w-[1054px] lg:mx-auto mt-8">
                <div className="top-page-wrapper bg-tosca rounded-[15px] px-6 py-10">
                    <div className="bottom-header space-y-4 text-black text-center max-w-[510px] lg:mx-auto">
                        <h1 className="title-page font-bold text-2xl lg:text-[30px]"></h1>
                        <p className="name-page font-semibold">خانه &gt; نتایج جستجو</p>
                        <Search />
                    </div>
                </div>
            </section>
            <main>
                <div className="main-wrapper px-6 my-10 lg:px-0 max-w-[1050px] lg:mx-auto">
                    <Courses />
                    <div className='text-center mt-12 lg:hidden'>
                        <button className='text-black bg-tosca rounded-[20px] font-bold text-[14px] w-[130px] h-[30px]'>بارگزاری بیشتر</button>
                    </div>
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

export default SearchResoults