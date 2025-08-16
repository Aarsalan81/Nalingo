import React, { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'

//// components
import Header from '../Components/Header'
import Offer from '../Components/Offer'
import Footer from '../Components/Footer'
import Courses from '../Components/Courses'
//// files
import PlayIcon from '../assets/Icons/Play.svg'
import Master from '../assets/Images/single-master.png'
import CommentImg from '../assets/Images/Teacher-Comment.jpg'
import LeftArrow from '../assets/Icons/Left-Arrow.svg'
import RightArrow from '../assets/Icons/Right-Arrow.svg'
import CourseImg from '../assets/Images/Course.jpg'
import SesionIcon from '../assets/Icons/sesion.svg'
import ClockIcon from '../assets/Icons/Clock.svg'

export default function SingleMaster() {

  const { teacherUUID } = useParams()

  const [teacherDetail, setTeacherDetail] = useState({})

  const commentsContainerRef = useRef(null)
  const commentRef = useRef(null)

  useEffect(() => {
    axios.get(`https://api.nalingo.com/api/teachers/detail/${teacherUUID}`)
      .then(res => {
        setTeacherDetail(res.data.data)
      }).catch(err => {
        console.log(err.response?.data)
      })
  }, [])

  const handleScrollComments = (direction) => {
    let itemWidth = commentRef.current.offsetWidth
    if (commentsContainerRef.current && direction === 'right') {
      commentsContainerRef.current.scrollLeft -= (itemWidth + 32)
    } else {
      commentsContainerRef.current.scrollLeft += (itemWidth + 32)
    }
  }

  return (
    <div>
      <Header />
      <section className="master-description px-6 lg:px-0 py-12">
        <div className="master-description-Wrapper max-w-[1050px] lg:mx-auto lg:flex lg:flex-row-reverse lg:justify-between lg:items-center">

          <div className="master-decription-top max-w-[26.3rem] text-center text-black lg:text-right lg:mt-[7.5rem]">
            <div className="h1 master-description-title font-bold text-2xl">{teacherDetail.teacherDetail?.teacherName}</div>
            <p className="master-description-text font-medium text-xl mt-6">{teacherDetail.teacherDetail?.bio}</p>
            {/* <div className='master-description-btns flex items-center justify-between mt-4'> */}
            {/* <Link className='min-w-[180px] h-[50px] bg-tosca flex items-center justify-center rounded-[15px]'>شروع آموزش</Link> */}
            {teacherDetail.teacherDetail?.teachingPreview && <video className='mx-auto rounded-2xl mt-4' src={teacherDetail.teacherDetail?.teachingPreview} controls></video>}
            {/* </div> */}
          </div>
          <div className="master-description-bottom lg:w-[36.6rem] lg:h-[33rem]">
            <img src={teacherDetail.teacherDetail?.teacherPhoto ? teacherDetail.teacherDetail?.teacherPhoto : Master} loading='lazy' alt="master" className="single-master w-full lg:h-full" />
          </div>
        </div>
      </section>
      <main>
        <div className="main-wrapper max-w-[1050px] lg:mx-auto px-6 lg:px-0 text-black">
          <section className='master-courses space-y-4'>
            <h1 className='text-center font-bold text-2xl'>دوره های استاد</h1>
            {teacherDetail.courses?.length !== 0 ? (
              <div className='grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4'>
                {teacherDetail.courses?.map((course, index) => (
                  <div key={index} className='bg-white shadow-md rounded-xl p-4 flex flex-col justify-between'>
                    <div className="rounded-lg overflow-hidden mb-3">
                      <img className='w-full h-32 object-cover rounded-md border border-[#D9D9D9]' src={CourseImg} alt="image" loading='lazy' />
                    </div>
                    {/* <div className='course-header'>
                      <p className='course-sesion'>
                        <img src={SesionIcon} alt="sesion" className='course-sesion-img' />
                        <span className='font-bold'>زبان</span>: {course.language}
                      </p>
                      <p className='course-time'>
                        <img src={ClockIcon} alt="clock" className='course-sesion-clock' />
                        <span className='font-bold'>سطح</span>: {course.level}
                      </p>
                    </div> */}
                    <div className='flex items-center flex-wrap gap-y-2 justify-between text-sm font-medium mb-2'>
                      <p className='text-[15px] font-medium line-clamp-2 text-black'>{course.courseName}</p>
                      {/* <p className='course-info-right'>{course.price} تومان</p> */}
                      <Link className='hover:underline text-blue' to={`/courses/single-course/${course.courseUUID}`}>مشاهده دوره</Link>
                    </div>
                    {/* <div className="courses-footer">
                      <p className='professor-name'>
                        <img src={TeacherImg} alt="teacher" />
                        استاد {course.Teacher.teacherName}
                      </p>
                      <img className='stars' src={Stars} alt="stars" />
                    </div> */}
                  </div>

                ))}

              </div>
            ) : (
              <p className='text-red text-center mt-4'>در حال حاضر دوره ای برای استاد مربوطه موجود نیست</p>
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

{/* <section className='students-comments pt-[4.5rem] lg:pt-20'>
    <h1 className='font-bold text-2xl text-center'>نظرات دانش آموزان</h1>
    <div className="parent-comments relative w-[70%] lg:w-[1050px] mx-auto pt-8">
      <button onClick={() => handleScrollComments('right')} onTouchEnd={() => handleScrollComments('right')} className='bg-tosca w-[34px] h-[34px] rounded-full flex items-center justify-center absolute top-1/2 -right-[30px] lg:-right-[40px]'>
        <img src={RightArrow} alt="arrow" />
      </button>
      <div ref={commentsContainerRef} className='students-comments-wrapper flex items-center lg:justify-between gap-x-8 lg:gap-x-11 overflow-hidden scroll-smooth'>
        <div ref={commentRef} className='w-[13rem] sm:w-64 md:w-80 h-[8.7rem] bg-white rounded-[15px] flex gap-x-[1.8rem] flex-shrink-0'>
          <div className='relative w-12 h-full bg-tosca rounded-r-[15px]'>
            <div className='absolute w-11 h-11 -left-[22px] top-5 rounded-full overflow-hidden'>
              <img src={CommentImg} alt="teacher" className='w-full h-full' />
            </div>
          </div>
          <div className='w-48 py-[.7rem] overflow-y-auto'>
            <h2 className='font-bold text-lg'>استاد شماره 1 </h2>
            <p className='font-medium text-sm'>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چا</p>
          </div>
        </div>
        <div className='w-[13rem] sm:w-64 md:w-80 h-[8.7rem] bg-white rounded-[15px] flex gap-x-[1.8rem] flex-shrink-0'>
          <div className='relative w-12 h-full bg-tosca rounded-r-[15px]'>
            <div className='absolute w-11 h-11 -left-[22px] top-5 rounded-full overflow-hidden'>
              <img src={CommentImg} alt="teacher" className='w-full h-full' />
            </div>
          </div>
          <div className='w-48 py-[.7rem] overflow-y-auto'>
            <h2 className='font-bold text-lg'>استاد شماره 1 </h2>
            <p className='font-medium text-sm'>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چا</p>
          </div>
        </div>
        <div className='w-[13rem] sm:w-64 md:w-80 h-[8.7rem] bg-white rounded-[15px] flex gap-x-[1.8rem] flex-shrink-0'>
          <div className='relative w-12 h-full bg-tosca rounded-r-[15px]'>
            <div className='absolute w-11 h-11 -left-[22px] top-5 rounded-full overflow-hidden'>
              <img src={CommentImg} alt="teacher" className='w-full h-full' />
            </div>
          </div>
          <div className='w-48 py-[.7rem] overflow-y-auto'>
            <h2 className='font-bold text-lg'>استاد شماره 1 </h2>
            <p className='font-medium text-sm'>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چا</p>
          </div>
        </div>
        <div className='w-[13rem] sm:w-64 md:w-80 h-[8.7rem] bg-white rounded-[15px] flex gap-x-[1.8rem] flex-shrink-0'>
          <div className='relative w-12 h-full bg-tosca rounded-r-[15px]'>
            <div className='absolute w-11 h-11 -left-[22px] top-5 rounded-full overflow-hidden'>
              <img src={CommentImg} alt="teacher" className='w-full h-full' />
            </div>
          </div>
          <div className='w-48 py-[.7rem] overflow-y-auto'>
            <h2 className='font-bold text-lg'>استاد شماره 1 </h2>
            <p className='font-medium text-sm'>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چا</p>
          </div>
        </div>
      </div>
      <button onClick={() => handleScrollComments('left')} onTouchEnd={() => handleScrollComments('left')} className='bg-tosca w-[34px] h-[34px] rounded-full flex items-center justify-center absolute top-1/2 -left-[30px] lg:-left-[40px]'>
        <img src={LeftArrow} alt="arrow" />
      </button>
    </div>
  </section> */}