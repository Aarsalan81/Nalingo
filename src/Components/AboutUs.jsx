import React from 'react'

function AboutUs() {
    return (
        <div>
            <div className="about-us-wrapper flex flex-col lg:flex-row justify-between mt-2">
                <h2 className="slogan font-bold text-3xl leading-[2.7rem]">لرنیفای فلان  و فلان و شعار اینجا بنویسید</h2>
                <div className="about-us-contents flex flex-col mt-4 lg:mt-0 lg:flex-row lg:items-center gap-8">
                    <p className="about-us-content-right max-w-[18.8rem] font-medium text-xl leading-[28.6px]">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه</p>
                    <p className="about-us-content-left max-w-[18.8rem] font-medium text-xl leading-[28.6px]">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه</p>
                </div>
            </div>
        </div>

    )
}

export default AboutUs