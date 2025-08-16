import React, { useEffect, useRef, useState } from 'react'
import LocationIcon from '../assets/Icons/Location.svg'
import PhoneIcon from '../assets/Icons/Phone.svg'
import EmailIcon from '../assets/Icons/Email.svg'
import DownArrow from '../assets/Icons/Down-Arrow.svg'

function Footer() {
  const [one , setOne] = useState(false)
  const [two , setTwo] = useState(false)
  const [three , setThree] = useState(false)
  const [isShow , setIsShow] = useState(0) 

  useEffect(() => {
    setIsShow(window.innerWidth >= 1024)
  }, [])
  
  window.addEventListener('resize' , () => {
    setIsShow(window.innerWidth >= 1024)
  })
  
  return (
    <div className="text-white py-8 bg-tosca max-w-[72.4rem] mb-0 mx-auto lg:pt-20 px-4 lg:px-20 rounded-[6px]">
      <div className=" px-4 grid grid-cols-1 md:grid-cols-4 gap-6 text-right">
        {/* توضیحات */}
        <div>
          <div className='w-[6.3rem] h-[6.3rem] bg-gray2 mx-auto rounded-[30px] lg:rounded-none lg:mx-0'></div>
          <p className="text-sm text-center lg:text-right mt-4 max-w-[16.7rem] font-normal leading-[23.8px] mx-auto lg:mx-0">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.
          </p>

        </div>
        {/* دسترسی سریع */}
        <div>
          <h3 className="text-lg flex items-center justify-between font-bold leading-[30.6px] mb-3">
            دسترسی سریع
            <button onClick={() => !one ? setOne(true) : setOne(false)} style={{transform : one ? 'rotate(180deg)' : 'rotate(0deg)'}} className='bottom-arrow border-none outline-none flex items-center justify-center w-[34px] h-[34px] rounded-full bg-yellow transition-transform lg:hidden'>
              <img src={DownArrow} alt="DownArrow" />
            </button>
          </h3>
          <ul style={{display: !isShow ? one ? 'block' : 'none' : 'block'}} className="space-y-4 font-normal text-sm hidden lg:block">
            <li><a href="#" className="leading-[23.8px]">لورم ایپسوم متن</a></li>
            <li><a href="#" className="leading-[23.8px]">لورم ایپسوم متن</a></li>
            <li><a href="#" className="leading-[23.8px]">لورم ایپسوم متن</a></li>
            <li><a href="#" className="leading-[23.8px]">لورم ایپسوم متن</a></li>
          </ul>
        </div>

        {/* دوره‌های اخیر */}
        <div>
          <h3 className="text-lg flex items-center justify-between font-bold leading-[30.6px] mb-3">
            دوره‌های اخیر
            <button onClick={() => !two ? setTwo(true) : setTwo(false)} style={{transform : two ? 'rotate(180deg)' : 'rotate(0deg)'}} className='bottom-arrow border-none outline-none flex items-center justify-center w-[34px] h-[34px] rounded-full bg-yellow transition-transform lg:hidden'>
              <img src={DownArrow} alt="DownArrow" />
            </button>
          </h3>
          <ul style={{display: !isShow ? two ? 'block' : 'none' : 'block'}} className="space-y-4 font-normal text-sm hidden lg:block">
            <li><a href="#" className="leading-[23.8px]">لورم ایپسوم متن</a></li>
            <li><a href="#" className="leading-[23.8px]">لورم ایپسوم متن</a></li>
            <li><a href="#" className="leading-[23.8px]">لورم ایپسوم متن</a></li>
            <li><a href="#" className="leading-[23.8px]">لورم ایپسوم متن</a></li>
          </ul>
        </div>

        {/* لینک‌های مفید */}
        <div>
          <h3 className="text-lg flex items-center justify-between font-bold leading-[30.6px] mb-3">
            لینک های مفید
            <button onClick={() => !three ? setThree(true) : setThree(false)} style={{transform : three ? 'rotate(180deg)' : 'rotate(0deg)'}} className='bottom-arrow border-none outline-none flex items-center justify-center w-[34px] h-[34px] rounded-full bg-yellow transition-transform lg:hidden'>
              <img src={DownArrow} alt="DownArrow" />
            </button>
          </h3>
          <ul style={{display:!isShow ? three ? 'block' : 'none' : 'block'}} className="space-y-4 font-normal text-sm hidden lg:block">
            <li><a href="#" className="leading-[23.8px]">لورم ایپسوم متن</a></li>
            <li><a href="#" className="leading-[23.8px]">لورم ایپسوم متن</a></li>
            <li><a href="#" className="leading-[23.8px]">لورم ایپسوم متن</a></li>
            <li><a href="#" className="leading-[23.8px]">لورم ایپسوم متن</a></li>
          </ul>
        </div>

      </div>
      <div className='contact flex flex-col gap-y-4 px-4 lg:px-0 lg:flex-row lg:items-center lg:gap-x-16 font-normal text-sm mt-8'>
        <p className="flex items-center gap-[5px] ">
          <img src={LocationIcon} alt="location" />
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم
        </p>
        <a href="mailto:info@haftkhan.com" className="flex items-center gap-[5px] leading-[23.8px]">
          <img src={EmailIcon} alt="email" />
          info@haftkhan.com</a>
        <a href="tel:09125554444" className="flex items-center gap-[5px] leading-[23.8px]">
          <img src={PhoneIcon} alt="phone" />
          09125554444</a>
        <div className="flex gap-[.4rem]">
          <a href="#" className="w-8 h-8 bg-white rounded-full text-white">
          </a>
          <a href="#" className="w-8 h-8 bg-white rounded-full text-white">
          </a>
          <a href="#" className="w-8 h-8 bg-white rounded-full text-white">
          </a>
        </div>
      </div>
      <div className='bg-tosca max-w-[72.4rem] mx-auto'>
        <hr className="border-t border-gray-400 mt-6" />
        <p className="text-center text-sm mt-8 ltr">© 2023 haftkhan • All Rights Reserved</p>

      </div>
    </div>
  )
}

export default Footer