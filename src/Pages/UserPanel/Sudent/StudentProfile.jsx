import React, { useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import axios from 'axios'

import RightArrowIcon from '../../../assets/Icons/Menu-Arrow-Black.svg'
import { useLocation } from 'react-router-dom'
import CompleteInformationStudent from './CompleteInformationStudent'

export default function StudentProfile(props) {
  const [isShowModal, setIsShowModal] = useState(false)
  const [studentProfileIsSuccess, setStudentProfileIsSuccess] = useState(false)
  const [detailResponse, setDetailResponse] = useState({})

  useEffect(() => {
    getDetail()
  }, [])

  useEffect(() => {
    if (studentProfileIsSuccess) {
      getDetail()
      setStudentProfileIsSuccess(false)
      props.setIsSuccess(true)
    }
  }, [studentProfileIsSuccess])

  const getDetail = () => {
    const token = Cookies.get('user_data')
    axios.get('https://api.nalingo.com/api/auth/profile', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then(res => {
      setDetailResponse(res.data.userDetail)
    }).catch(err => {
      alert(err.response?.data)
    })
  }

  return (
    <>
      <div className={`${!props.profile ? 'hidden' : 'block'} bg-panel-menu text-black h-full rounded-[30px] py-6 px-8 space-y-8 lg:block lg:w-3/5 lg:mx-auto`}>
        <img className='lg:hidden' src={RightArrowIcon} alt="arrow" onClick={() => props.setProfile(false)} />
        <form className='space-y-4'>
          <div className='flex flex-col space-y-2 font-normal text-lg'>
            <label htmlFor="name">نام :</label>
            <input className='rounded-[30px] outline-none px-4 py-2' id='name' type="text" value={detailResponse.firstName || ''} readOnly />
          </div>
          <div className='flex flex-col space-y-2 font-normal text-lg'>
            <label htmlFor="family">نام خانوادگی :</label>
            <input className='rounded-[30px] outline-none px-4 py-2' id='family' type="text" value={detailResponse.lastName || ''} readOnly />
          </div>
          <div className='flex flex-col space-y-2 font-normal text-lg'>
            <label htmlFor="phone">ایمیل:</label>
            <input className='rounded-[30px] outline-none px-4 py-2' id='phone' type="text" value={detailResponse.email || ''} readOnly />
          </div>
          <div className='flex flex-col space-y-2 font-normal text-lg'>
            <label htmlFor="age">سن :</label>
            <input className='rounded-[30px] outline-none px-4 py-2' id='age' type="text" value={detailResponse.age || ''} readOnly />
          </div>
          <div className='flex flex-col space-y-2 font-normal text-lg'>
            <p>جنسیت :</p>
            <div className='flex gap-x-4 pr-12'>
              <div>
                <label htmlFor="male">مرد :</label>
                <input id='male' type="radio" readOnly checked={detailResponse.gender === 'men'} />
              </div>
              <div>
                <label htmlFor="female">زن :</label>
                <input id='female' type="radio" readOnly checked={detailResponse.gender === 'women'} />
              </div>
            </div>
          </div>
          <button type='button' className='bg-orange rounded-[30px] py-4 px-2 font-normal text-lg mt-4' onTouchEnd={() => setIsShowModal(true)} onClick={() => setIsShowModal(true)}>تغییر پروفایل</button>
        </form>
      </div>
      <div className={`${isShowModal ? 'block' : 'hidden'} fixed z-10 bg-black inset-0 opacity-90`}></div>
      {isShowModal && <CompleteInformationStudent setIsShowModal={setIsShowModal} detailResponse={detailResponse} setStudentProfileIsSuccess={setStudentProfileIsSuccess} />}
    </>
  )
}
