import React, { useEffect, useState } from 'react'
import { useFormik } from 'formik'
import Cookies from 'js-cookie'
import axios from 'axios'
import * as Yup from 'yup'

import RightArrowIcon from '../../../assets/Icons/Menu-Arrow-Black.svg'
import XIcon from '../../../assets/Icons/X-Icon.svg'
import UploadIcon from '../../../assets/Icons/UploadIcon.svg'

export default function AddCourseThirdStep(props) {
    const [chapters, setChapters] = useState(props.resSecondStep)
    const [courseUUID, setCourseUUID] = useState(props.resFirstStep)
    const [video, setVideo] = useState({})

    // close modal
    const handleCloseModal = async () => {
        props.setIsShowModal(false)
        addEpisodeFormik.resetForm()
        await handleDeleteChapters()
        handleDeleteCourse()
        props.setStep('step1')
    }

    // previous step
    const handlePreviousStep = async () => {
        await handleDeleteChapters()
        props.setStep('step2')
    }

    // delete chapters
    const handleDeleteChapters = async () => {
        try {
            const UUIDs = []
            chapters.map(ch => {
                UUIDs.push(ch.chapterUUID)
            })
            const token = Cookies.get('user_data')
            for (let uuid of UUIDs) {
                const res = await axios.delete(`https://api.nalingo.com/api/chapters/${uuid}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
            }
        } catch (err) {
            alert(err.response?.data)
        }
    }

    // delete course
    const handleDeleteCourse = async () => {
        try {
            const token = Cookies.get('user_data')
            const res = await axios.delete(`https://api.nalingo.com/api/courses/${courseUUID}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
        } catch (err) {
            alert(err.response?.data)
        }
    }

    //  add episode
    const handleAddEpisode = chUUID => {
        const newChapters = chapters.map(ch =>
            ch.chapterUUID === chUUID
                ? { ...ch, episodes: [...ch.episodes, { id: Date.now(), title: '', videoLink: '' }] }
                : ch
        )
        setChapters(newChapters)
        addEpisodeFormik.setFieldValue('chapters', newChapters)
    }

    // update title of episode
    const handleUpdateTitle = (chapterID, episodeID, value) => {
        const newChapters = chapters.map(ch =>
            ch.chapterUUID === chapterID ?
                { ...ch, episodes: [...ch.episodes.map(ep => ep.id === episodeID ? { ...ep, title: value } : ep)] }
                : ch
        )
        setChapters(newChapters)
        addEpisodeFormik.setFieldValue('chapters', newChapters)
    }

    // upload video
    const handleUpdateVideo = (targetFile, chapterID, episodeID) => {
        if (targetFile) {
            const isMp4 = targetFile.type === "video/mp4"
            const maxSiza = targetFile.size <= 150 * 1024 * 1024

            if (!isMp4 || !maxSiza) {
                alert('فرمت فایل باید mp4 باشد و حداکثر باید ۱۵۰ مگابایت باشد')
                e.target.value = null
                return
            }

            const newChapters = chapters.map(ch =>
                ch.chapterUUID === chapterID ?
                    { ...ch, episodes: [...ch.episodes.map(ep => ep.id === episodeID ? { ...ep, videoLink: targetFile } : ep)] }
                    : ch
            )

            setChapters(newChapters)

            addEpisodeFormik.setFieldValue("chapters", newChapters)
            setVideo(prev => ({ ...prev, [episodeID]: URL.createObjectURL(targetFile) }))
        }
    }

    // delete episode
    const handleDeleteEpisode = (chapterID, episodeID) => {
        const newChapters = chapters.map(ch =>
            ch.chapterUUID === chapterID ?
                { ...ch, episodes: [...ch.episodes.filter(ep => ep.id !== episodeID)] }
                : ch
        )
        setChapters(newChapters)
        addEpisodeFormik.setFieldValue('chapters', newChapters)
        handleDeleteVideo(episodeID)
    }

    // delete video
    const handleDeleteVideo = (episodeID) => {
        setVideo((prev) => {
            const updatedPreviews = { ...prev };
            if (updatedPreviews[episodeID]) {
                URL.revokeObjectURL(updatedPreviews[episodeID]);
                delete updatedPreviews[episodeID];
            }
            return updatedPreviews;
        });
    }

    // send to backend
    const addEpisodeFormik = useFormik({
        initialValues: { chapters },

        validationSchema: Yup.object({
            chapters: Yup.array().of(
                Yup.object().shape({
                    episodes: Yup.array().of(
                        Yup.object().shape({
                            title: Yup.string().required('نام قسمت الزامی است'),
                            videoLink: Yup.mixed().required('آپلود ویدیو الزامی است'),
                        })
                    ),
                })
            ),
        }),

        onSubmit: async (values) => {
            try {
                props.setLoading(true)
                const token = Cookies.get('user_data')
                for (const ch of values.chapters) {
                    for (const ep of ch.episodes) {
                        const formData = new FormData()
                        formData.append('chapterUUID', ch.chapterUUID)
                        formData.append('episodeName', ep.title)

                        if (ep.videoLink) {
                            formData.append('videoLink', ep.videoLink)
                        }

                        try {
                            const response = await axios.post('https://api.nalingo.com/api/episodes', formData, {
                                headers: {
                                    Authorization: `Bearer ${token}`,
                                    'Content-Type': 'multipart/form-data'
                                }
                            })
                            props.setLoading(false)
                            props.setIsShowModal(false)
                            props.setIsSuccess(true)
                            addEpisodeFormik.resetForm()
                            props.setStep('step1')
                            // handleReturnInThirdStep()
                        } catch (err) {
                            alert(err.response ? err.response.data : err.message)
                        }
                    }
                }
                alert('قسمت ها با موفقیت ایجاد شدند')
            } catch (err) {
                alert(err?.data?.message)
            }
        }
    });

    return (
        <>
            <form onSubmit={addEpisodeFormik.handleSubmit} className='space-y-2 max-h-[80vh] overflow-y-auto'>
                <div className='text-center'>
                    <h2>اطلاعات فصل و قسمت</h2>
                    <small>(حجم مشخص شده برای هر ویدیو 70مگابایت میباشد.)</small>
                </div>
                {chapters.map((ch, chapterIndex) => (
                    <div key={ch.chapterUUID}>
                        <div className='flex items-center gap-x-2'>
                            <label>نام فصل {chapterIndex + 1} :</label>
                            <input className='rounded-[30px] w-[40%] outline-none px-4 py-1 shadow-lg' value={ch.chapterName} readOnly type="text" />
                            <button type='button' className='flex items-center gap-x-2 bg-orange rounded-[30px] py-2 px-4' onClick={() => handleAddEpisode(ch.chapterUUID)}>
                                افزودن قسمت
                            </button>
                        </div>

                        {ch.episodes.map((ep, episodeIndex) => (
                            <div key={ep.id} className='flex items-center gap-x-2 mt-2'>
                                <div>
                                    <label>نام قسمت {episodeIndex + 1} :</label>
                                    <input
                                        className='rounded-[30px] w-[60%] h-[34px] outline-none px-4 py-1 shadow-lg'
                                        type="text"
                                        // value={ep.title}
                                        onChange={e => handleUpdateTitle(ch.chapterUUID, ep.id, e.target.value)}
                                    />
                                    {addEpisodeFormik.touched.chapters?.[chapterIndex]?.episodes?.[episodeIndex]?.title && addEpisodeFormik.errors.chapters?.[chapterIndex]?.episodes?.[episodeIndex]?.title ? (
                                        <div className='text-red text-base'>{addEpisodeFormik.errors.chapters[chapterIndex].episodes[episodeIndex].title}</div>
                                    ) : null}
                                </div>
                                <div>
                                    <div className='flex items-center gap-x-12'>
                                        <p>ویدیو :</p>
                                        {video[ep.id] && (
                                            <video className='mt-2 rounded-lg max-w[60%] h-[5.5rem]' src={video[ep.id]} controls>
                                                این ویدئو در مرورگر شما پشتیبانی نمیشود
                                            </video>
                                        )}
                                        <div className='flex gap-x-2'>
                                            <div className='bg-orange rounded-[30px] py-[.5rem] h-10' style={{ width: 'clamp(2rem, 4vw, 4rem)' }}>
                                                <label htmlFor={`uploadTeaser-${ch.chapterUUID}-${ep.id}`} className='lg:cursor-pointer'>
                                                    <img className='h-full w-full' src={UploadIcon} alt="upload" />
                                                </label>
                                                <input
                                                    className='hidden'
                                                    id={`uploadTeaser-${ch.chapterUUID}-${ep.id}`}
                                                    type="file"
                                                    accept='video/mp4'
                                                    onChange={e => handleUpdateVideo(e.currentTarget.files[0], ch.chapterUUID, ep.id)}
                                                />
                                            </div>
                                            <button
                                                className='bg-red rounded-[30px] py-[.5rem] h-10'
                                                style={{ width: 'clamp(2rem, 4vw, 4rem)' }}
                                                type='button'
                                                onClick={() => handleDeleteEpisode(ch.chapterUUID, ep.id)}
                                            >
                                                <img className='w-full h-full' src={XIcon} alt="delete" />
                                            </button>
                                        </div>
                                    </div>
                                    {addEpisodeFormik.touched.chapters?.[chapterIndex]?.episodes?.[episodeIndex]?.videoLink && addEpisodeFormik.errors.chapters?.[chapterIndex]?.episodes?.[episodeIndex]?.videoLink ? (
                                        <div className='text-red text-base'>{addEpisodeFormik.errors.chapters[chapterIndex].episodes[episodeIndex].videoLink}</div>
                                    ) : null}
                                </div>
                            </div>
                        ))}
                        <hr className='mt-4' />
                        {/* <p className='before:inline-block before:w-2/5 before:h-[1px] before:bg-black flex items-center after:inline-block after:w-2/5 after:h-[1px] after:bg-black'>
                            +ایجاد قسمت جدید
                        </p> */}
                    </div>
                ))}
                <div>
                    <div className='flex items-center gap-x-2 justify-center'>
                        <button type='submit' className='flex items-center gap-x-2 bg-orange rounded-[30px] py-2 px-4 mt-4'>
                            <img src={RightArrowIcon} alt="arrow" />
                            اتمام
                        </button>
                        <button type='button' className='flex items-center gap-x-2 bg-orange rounded-[30px] py-2 px-4 mt-4' onClick={handlePreviousStep}>
                            صفحه قبل
                            <img className='rotate-180' src={RightArrowIcon} alt="arrow" />
                        </button>
                    </div>
                    <button type='button' className='flex items-center gap-x-1 mx-auto bg-red rounded-[30px] py-2 px-3 mt-1' onTouchEnd={handleCloseModal} onClick={handleCloseModal}>
                        بازگشت
                        <img className='w-4 h-4' src={XIcon} alt="return" />
                    </button>

                </div>
            </form>
        </>
    )
}

