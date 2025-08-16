import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import Cookies from 'js-cookie'

//// components
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import Courses from '../Components/Courses'
import Offer from '../Components/Offer'

//// files
import TopMainVideo from '../assets/Images/video-picture.jpg'
import DownArrow from '../assets/Icons/Down-Arrow.svg'
import MasterPicture from '../assets/Images/Teacher-Comment.jpg'
import PlayIcon from '../assets/Icons/Play (2).svg'
import '../assets/Styles/SingleCourse.css'

export default function SingleCourse() {

    const { courseUUID } = useParams()
    const commentsRef = useRef(null)
    const navigate = useNavigate()

    // const [isCommentsOpen, setIsCommentsOpen] = useState(true)
    const [chapterIndex, setChapterIndex] = useState(null)
    const [response, setResponse] = useState({})
    const [chapters, setChapters] = useState([])
    const [hasAccess, setHasAccess] = useState(false)
    const [role, setRole] = useState('')

    // get data
    useEffect(() => {
        setRole(Cookies.get("user_role"))
        const token = Cookies.get('user_data')
        axios.get(`https://api.nalingo.com/api/courses/${courseUUID}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => {
                setResponse(res.data.response)
                setHasAccess(res.data.hasAccess)
                const newChapters = res.data.response.Chapters
                const updateNewChapters = []
                for (let ch of newChapters) {
                    updateNewChapters.push({ ...ch, isOpen: false })
                }
                setChapters(updateNewChapters)
            }).catch(err => {
                alert(err?.response?.data?.message)
            })
    }, [])

    // add to shopping cart
    const handleAddToCart = async uuid => {
        const token = Cookies.get('user_data')
        if (token) {
            try {
                const token = Cookies.get('user_data')
                const res = await axios.post(`https://api.nalingo.com/api/carts/${uuid}`, null, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                alert(res.data.message)
            } catch (err) {
                alert(err.response?.data?.message)
            }
        } else {
            alert('ابتدا ثبت نام کنید یا وارد شوید')
        }
    }

    const handleClick = (uuid, index) => {
        setChapters(prev =>
            prev.map((ch, i) =>
                i === index ? { ...ch, isOpen: !ch.isOpen } : ch
            )
        );
        setChapterIndex(index);
    };

    return (
        <div>
            <Header />
            <main>
                <div className="main-wrapper px-6 lg:px-0 pt-16 max-w-[1050px] mx-auto text-black">
                    {/* main top  */}
                    <section className='lg:flex lg:flex-row-reverse lg:justify-end lg:gap-x-12 lg:items-end '>
                        <div className='space-y-6 max-w-[26.3rem]'>
                            <h1 className='font-bold text-3xl'>استاد {response.Teacher?.teacherName}</h1>
                            <h2 className='text-red font-bold text-3xl'>{response.price} تومان</h2>
                            <p className='font-medium text-xl'>{response.description}</p>
                            {role !== 'teacher' && <button className='bg-tosca w-[14.7rem] h-[50px] rounded-[15px] font-normal text-lg' onClick={() => handleAddToCart(response.courseUUID)} disabled={hasAccess}>{hasAccess ? 'شما در این دوره ثبت نام کرده اید' : 'ثبت نام دوره'}</button>}
                            {response.courseType === 'online' && (
                                <button
                                    className="bg-green-600 w-[14.7rem] h-[50px] rounded-[15px] font-normal text-lg text-white mt-4"
                                    disabled={!hasAccess}
                                    onClick={() =>
                                        navigate(`/video-call/${response.courseUUID}`, {
                                            state: {
                                                user: {
                                                    name: response.Teacher?.teacherName,
                                                    role: Cookies.get("user_role"),
                                                    uuid: Cookies.get("user_UUID"),
                                                },
                                            },
                                        })
                                    }
                                >
                                    🎥 ورود به کلاس آنلاین
                                </button>

                            )}
                        </div>
                        <div className='mt-8 lg:w-[31.8rem] lg:h-[25rem] rounded-[15px] overflow-hidden'>
                            <video className='w-full h-full' src={response.coursePreview} controls></video>
                        </div>
                    </section>
                    <section className='pt-12'>
                        {/* course headings */}
                        {response.courseType === 'offline' && <h2 className='font-bold text-3xl'>سر فصل های دوره</h2>}
                        <div className={`${response.courseType === 'offline' ? 'lg:flex' : 'lg:block'}  lg:gap-x-8 lg:items-baseline`}>
                            <ul className='mt-6 space-y-4 lg:w-[68%]'>
                                {response.courseType === 'offline' && (
                                    chapters?.map((ch, index) => (
                                        <li key={index} className='min-h-[75px] bg-white font-bold text-2xl rounded-[15px] flex flex-col justify-center px-4 py-4'>
                                            <div className='flex items-center justify-between'>
                                                {ch.chapterName}
                                                <button
                                                    onClick={() => handleClick(ch.chapterUUID, index)}
                                                    style={{
                                                        transform: !ch.isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                                        backgroundColor: ch.isOpen ? 'var(--yellow)' : 'var(--tosca)'
                                                    }}
                                                    className='w-6 h-6 rounded-full flex items-center justify-center bg-tosca transition-transform'
                                                >
                                                    <img src={DownArrow} alt="arrow" />
                                                </button>
                                            </div>

                                            {ch.Episodes?.map((ep, epIndex) => (
                                                <div key={epIndex} style={{ display: ch.isOpen ? 'block' : 'none' }} className='font-medium text-base pt-6'>
                                                    <div className='number-season relative flex items-center justify-between mt-8'>
                                                        <p>{ep.episodeName}</p>
                                                        <div className='flex items-center gap-x-2'>
                                                            {hasAccess && (
                                                                <video
                                                                    className='rounded-2xl max-h-28'
                                                                    src={ep.videoLink}
                                                                    controls
                                                                    controlsList="nodownload"
                                                                    onContextMenu={(e) => e.preventDefault()}
                                                                    disablePictureInPicture
                                                                ></video>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </li>
                                    ))
                                )}
                            </ul>
                            {/* about master */}
                            <div
                                className={`bg-white rounded-[15px] p-[1.2rem] mt-16 ${response.courseType === 'offline'
                                    ? 'max-w-[24.5rem]'
                                    : 'w-full lg:w-[60%] mx-auto'
                                    }`}
                            >
                                <h3 className='font-bold text-2xl'>درباره استاد این دوره</h3>

                                <div className='flex items-center gap-x-2 mt-6'>
                                    <div className='w-[78.5px] h-[78px] flex items-center justify-center rounded-full overflow-hidden'>
                                        <img src={MasterPicture} loading='lazy' alt="picture" className='w-full h-full' />
                                    </div>
                                    <div>
                                        <p className='font-bold text-xl'>
                                            استاد {response.Teacher?.teacherName}
                                        </p>
                                        {/* <p className='font-semibold text-lg'>فارغ التحصیل فلان و فلان</p> */}
                                    </div>
                                </div>

                                <p className='font-medium text-xl mt-6 max-h-[150px] overflow-y-auto pr-2'>
                                    {response.Teacher?.bio}
                                </p>

                                <button
                                    className={`bg-tosca ${response.courseType === 'offline'
                                        ? 'w-full'
                                        : 'w-[200px] mx-auto block'
                                        } h-[50px] rounded-[15px] font-normal text-lg mt-10`}
                                >
                                    <Link to={`/masters/single-master/${response.Teacher?.teacherUUID}`}>
                                        مشاهده دیگر دوره‌ها
                                    </Link>
                                </button>
                            </div>

                        </div>
                    </section>
                    <section className='pt-16'>
                        <Offer />
                    </section>
                </div>
            </main>
            <footer className='lg:pb-6 pt-20'>
                <Footer />
            </footer>
        </div>
    )
}

// const handleOpenComments = () => {
//     let comments = commentsRef.current
//     if (comments.hidden) {
//         comments.hidden = false
//         setIsCommentsOpen(true)

//     } else {
//         comments.hidden = true
//         setIsCommentsOpen(false)
//     }
// }
{/* number of students */ }
{/* <div className='border-tosca grid grid-cols-2 lg:grid-cols-5 border-[1px] p-2 rounded-[15px] mt-8 gap-y-4'>
                                                    <div className='text-center'>
                                                        <p className='font-bold text-xl'>تعداد دانشجو</p>
                                                        <p className='font-semibold text-lg'>1450+</p>
                                                    </div>
                                                    <div className='text-center'>
                                                        <p className='font-bold text-xl'>تعداد دانشجو</p>
                                                        <p className='font-semibold text-lg'>1450+</p>
                                                        </div>
                                                    <div className='text-center'>
                                                        <p className='font-bold text-xl'>تعداد دانشجو</p>
                                                        <p className='font-semibold text-lg'>1450+</p>
                                                    </div>
                                                    <div className='text-center'>
                                                        <p className='font-bold text-xl'>تعداد دانشجو</p>
                                                        <p className='font-semibold text-lg'>1450+</p>
                                                    </div>
                                                    <div className='text-center'>
                                                        <p className='font-bold text-xl'>تعداد دانشجو</p>
                                                        <p className='font-semibold text-lg'>1450+</p>
                                                    </div>
                                                    <div className='text-center'>
                                                        <p className='font-bold text-xl'>تعداد دانشجو</p>
                                                        <p className='font-semibold text-lg'>1450+</p>
                                                    </div>
                                                    <div className='text-center'>
                                                        <p className='font-bold text-xl'>تعداد دانشجو</p>
                                                        <p className='font-semibold text-lg'>1450+</p>
                                                    </div>
                                                    <div className='text-center'>
                                                        <p className='font-bold text-xl'>تعداد دانشجو</p>
                                                        <p className='font-semibold text-lg'>1450+</p>
                                                    </div>
                            
                                                </div> */}
{/* comments */ }
{/* <section className='hidden lg:block pt-24'>
                        <div className='relative bg-white w-[54.5rem] max-h-[23rem] overflow-y-auto mx-auto p-6 rounded-[15px]'>
                            <h3 className='sticky top-0 flex justify-between items-center font-bold text-[25px]'>
                                نظرات
                                <button onClick={handleOpenComments} style={{ transform: !isCommentsOpen ? 'rotate(0deg)' : 'rotate(180deg)' }} className='bg-tosca w-[34px] h-[35px] flex items-center justify-center rounded-full transition-transform'>
                                    <img src={DownArrow} alt="aroww" />
                                </button>
                            </h3>
                            <div ref={commentsRef}>
                            <div className='mt-12 bg-lightViolet rounded-[20px] p-[1.3rem]'>
                                    <div className='flex justify-between items-center'>
                                    <div className='flex w-[170px] gap-x-2'>
                                            <div className='shrink-0 rounded-full overflow-hidden'>
                                            <img src={MasterPicture} alt="master" className='w-full h-full' />
                                            </div>
                                            <div className='shrink-0 space-y-1'>
                                                <p className='font-bold text-sm'>دانشجو فلان فلانی</p>
                                                <p className='font-normal text-sm'>24 آذر 1403</p>
                                            </div>
                                            </div>
                                            <button className='w-[8.5rem] h-[36px] border-tosca border-[1px] rounded-[15px] hover:bg-tosca transition-all duration-300 hover:text-white'>پاسخ</button>
                                            </div>
                                            <div className='px-[3.3rem] py-4 space-y-6'>
                                            <p>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه</p>
                                            <p>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه</p>
                                            </div>
                                </div>
                                <div className='mt-12 bg-lightViolet rounded-[20px] p-[1.3rem]'>
                                    <div className='flex justify-between items-center'>
                                        <div className='flex w-[170px] gap-x-2'>
                                            <div className='shrink-0 rounded-full overflow-hidden'>
                                            <img src={MasterPicture} alt="master" className='w-full h-full' />
                                            </div>
                                            <div className='shrink-0 space-y-1'>
                                            <p className='font-bold text-sm'>دانشجو فلان فلانی</p>
                                                <p className='font-normal text-sm'>24 آذر 1403</p>
                                            </div>
                                            </div>
                                        <button className='w-[8.5rem] h-[36px] border-tosca border-[1px] rounded-[15px] hover:bg-tosca transition-all duration-300 hover:text-white'>پاسخ</button>
                                        </div>
                                    <div className='px-[3.3rem] py-4 space-y-6'>
                                        <p>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه</p>
                                        <p>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه</p>
                                        </div>
                                </div>
                            </div>
                        </div>
                        </section> */}
{/* frequently ask questions */ }
{/* <section className='pt-16 lg:flex lg:gap-x-8 lg:items-center'>
                        <div className='max-w-[26.3rem]'>
                        <h3 className='font-bold text-2xl'>این دوره مناسب چه کسانی است؟</h3>
                        <p className='font-medium text-xl mt-4'>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه</p>
                        <p className='font-medium text-xl mt-8'>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه</p>
                        <button className='w-[16.4rem] h-14 bg-tosca rounded-[15px] mt-8 font-normal text-lg' onClick={() => handleAddToCart(response.courseUUID)}>ثبت نام دوره</button>
                        </div>
                        <ul className='pt-8 space-y-7 mt-8 lg:w-full'>
                            <li>
                                <div className='flex items-center justify-between font-medium text-[25px]'>
                                    سوالات متداول اول
                                    <button className='w-6 h-6 rounded-full flex items-center justify-center bg-tosca'>
                                        <img src={DownArrow} alt="arrow" />
                                    </button>
                                    </div>
                                    <hr className='border-tosca mt-4' />
                                    </li>
                                    <li>
                                    <div className='flex items-center justify-between font-medium text-[25px]'>
                                    سوالات متداول اول
                                    <button className='w-6 h-6 rounded-full flex items-center justify-center bg-tosca'>
                                    <img src={DownArrow} alt="arrow" />
                                    </button>
                                </div>
                                <hr className='border-tosca mt-4' />
                            </li>
                            <li>
                                <div className='flex items-center justify-between font-medium text-[25px]'>
                                    سوالات متداول اول
                                    <button className='w-6 h-6 rounded-full flex items-center justify-center bg-tosca'>
                                    <img src={DownArrow} alt="arrow" />
                                    </button>
                                </div>
                                <hr className='border-tosca mt-4' />
                            </li>
                            <li>
                            <div className='flex items-center justify-between font-medium text-[25px]'>
                                    سوالات متداول اول
                                    <button className='w-6 h-6 rounded-full flex items-center justify-center bg-tosca'>
                                        <img src={DownArrow} alt="arrow" />
                                    </button>
                                </div>
                                <hr className='border-tosca mt-4' />
                            </li>
                            <li>
                            <div className='flex items-center justify-between font-medium text-[25px]'>
                                    سوالات متداول اول
                                    <button className='w-6 h-6 rounded-full flex items-center justify-center bg-tosca'>
                                    <img src={DownArrow} alt="arrow" />
                                    </button>
                                </div>
                                <hr className='border-tosca mt-4' />
                                </li>
                        </ul>
                    </section> */}
{/* related courses */ }
{/* <section className='pt-20'>
                        <h2 className='font-bold text-2xl text-center'>دوره های مرتبط</h2>
                        <Courses />
                    </section> */}