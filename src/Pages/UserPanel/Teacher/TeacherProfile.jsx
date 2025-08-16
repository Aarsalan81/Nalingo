import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Cookies from 'js-cookie'

import RightArrowIcon from '../../../assets/Icons/Menu-Arrow-Black.svg'
import ProfileIMG from '../../../assets/Images/profile-img.jpg'
import PlayIcon from '../../../assets/Icons/Play-Teaser-Icon.svg'
import UploadIcon from '../../../assets/Icons/UploadIcon.svg'
import XIcon from '../../../assets/Icons/X-Icon.svg'
import CheckIcon from '../../../assets/Icons/Check-Icon.svg'
import CompleteInformation from './CompleteInformation'



export default function TeacherProfile(props) {
    const [isShowModal, setIsShowModal] = useState(false)
    const [profileIsSuccess, setProfileIsSuccess] = useState(false)
    const [detailResponse, setDetailResponse] = useState({})
    

    useEffect(() => {
        getDetail()
    }, [])
    useEffect(() => {
        if (profileIsSuccess) {
            getDetail()
            setProfileIsSuccess(false)
        }
    }, [profileIsSuccess])
    
    const getDetail = () => {
        const token = Cookies.get('user_data')
        axios.get('https://api.nalingo.com/api/teachers/profile', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            setDetailResponse(res.data.teacherDetail)
            props.setTeacherProfile(res.data.teacherDetail.teacherPhoto)
            props.setIsSuccess(true)
        }).catch(err => {
            alert(err.response?.data)
        })
    }



    return (
        <>
            <section className={`${!props.profile ? 'hidden' : 'block'} bg-panel-menu text-black rounded-[30px] py-6 px-8 font-normal text-xl lg:block lg:w-3/5 lg:mx-auto`}>
                <img className='lg:hidden' src={RightArrowIcon} alt="arrow" onTouchEnd={() => props.setProfile(false)} />
                <div className='overflow-hidden rounded-full mx-auto lg:w-24 lg:h-24'>
                    <img className='w-full h-full' src={detailResponse.teacherPhoto ? detailResponse.teacherPhoto : ProfileIMG} alt="profile" />
                </div>
                <form className='space-y-1'> 
                    <div className='flex flex-col space-y-2'>
                        <label htmlFor="teacherName">نام  و نام خانوادگی :</label>
                        <input className='rounded-[30px] outline-none px-4 py-2 shadow-lg' id='teacherName' type="text" value={detailResponse.teacherName || ''} readOnly />
                    </div>
                    <div className='flex flex-col space-y-2'>
                        <label htmlFor="email">ایمیل :</label>
                        <input className='rounded-[30px] outline-none px-4 py-2 shadow-lg' id='email' type="email" value={detailResponse.email || ''} readOnly />
                    </div>
                    <div className='flex flex-col space-y-2'>
                        <label htmlFor="bio">بایوگرافی :</label>
                        <textarea className='rounded-[30px] outline-none px-4 py-2 shadow-lg resize-none' id='bio' value={detailResponse.bio || ''} readOnly rows={3} maxLength={150} />
                    </div>
                    <div className='flex flex-col space-y-2'>
                        <label htmlFor="cardNumber">شماره کارت :</label>
                        <input className='rounded-[30px] outline-none px-4 py-2 shadow-lg' id='cardNumber' type="text" value={detailResponse.cardNumber || ''} readOnly />
                    </div>
                    <div className='flex flex-col space-y-2'>
                        <label htmlFor="iban">شماره شبا :</label>
                        <input className='rounded-[30px] outline-none px-4 py-2 shadow-lg' id='iban' type="text" value={detailResponse.iban || ''} readOnly />
                    </div>

                    <div className='flex flex-col space-y-2'>
                        <p>تیزر تدریس:</p>
                        <div className='mx-auto'>
                            <video className='max-w-[80%] rounded-2xl' src={detailResponse.teachingPreview} controls></video>
                        </div>
                    </div>
                    <button type='button' className='bg-orange rounded-[30px] py-2 px-3 font-normal mt-4 text-lg' onTouchEnd={() => setIsShowModal(true)} onClick={() => setIsShowModal(true)}>تغییر پروفایل</button>
                </form>
            </section>
            <div className={`${isShowModal ? 'block' : 'hidden'} fixed z-10 bg-black inset-0 opacity-95`}></div>
            {isShowModal && <CompleteInformation detailResponse={detailResponse} setProfileIsSuccess={setProfileIsSuccess} setIsShowModal={setIsShowModal} />}
        </>
    )
}
