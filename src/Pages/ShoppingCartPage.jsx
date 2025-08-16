import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Cookies from 'js-cookie'

import TrashIcon from '../assets/Icons/Trash-Icon.svg'

export default function ShoppingCartPage() {

  const [response, setResponse] = useState(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = () => {
    const token = Cookies.get('user_data')
    if (token) {
      axios.get('https://api.nalingo.com/api/carts', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }).then(res => {
        setResponse(res.data)
      }).catch(err => {
        alert(err.response?.data?.message)
      })

    }
  }

  const handleDeleteCourse = async uuid => {
    try {
      const token = Cookies.get('user_data')
      const res = await axios.delete(`https://api.nalingo.com/api/carts/${uuid}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      console.log(res)
      fetchData()

    } catch (err) {
      alert(err.response.data.message)
    }
  }

  const handlePayment = async () => {
    try {
      const token = Cookies.get('user_data')
      const res = await axios.post('https://api.nalingo.com/api/payments/request', null, {
        headers: {
          Authorization: `Bearer ${token}`,
          callback_url: 'https://api.nalingo.com/payment-result'
        }
      })
      window.location.href = res.data.url

    } catch (err) {
      alert(err.response?.data?.message)
    }
  }

  if (!response) return (
    <h1 className='text-center p-4'>لطفا ثبت نام کنید یا وارد شوید</h1>
  )

  return (
    <div>
      <div className='px-6 py-8 w-full lg:flex lg:gap-x-2 lg:py-0 lg:px-0'>
        <div className="max-w-[820px] mx-auto text-lg lg:w-[55%] lg:pt-4">
          <div className="grid grid-cols-3 bg-form-background h-20 text-center content-center text-black font-bold rounded-[30px]">
            <div>دوره‌ها</div>
            <div>قیمت (تومان)</div>
            <div></div>
          </div>
          <div className='space-y-2 mt-2'>
            {response.courses.map((course, index) => (
              <div key={course.courseId} className="grid grid-cols-3 items-center bg-cart-background py-4 rounded-[30px] h-28">
                <div className="text-center">{course.Course.courseName}</div>
                <div className="text-blue text-center font-bold">{course.Course.price}</div>
                <button className='mx-auto' onClick={() => handleDeleteCourse(course.Course.courseUUID)}>
                  <img src={TrashIcon} alt="trash" />
                </button>
              </div>
            ))}
          </div>
        </div>
        <footer className='bg-tosca p-12 rounded-[30px] text-center font-extrabold mt-28 lg:w-2/5 lg:min-h-screen lg:mt-0 lg:rounded-none lg:flex lg:items-center lg:justify-center'>
          <div className='space-y-4 lg:space-y-4 lg:bg-total-price-phone lg:p-12 lg:rounded-[30px]'>
            <p className='text-xl'>قیمت کل دوره ها</p>
            <p className='text-2xl text-total-price-color'>{response.totalPrice} تومان</p>
            {response.courses.length !== 0 && (
              <div className='flex flex-col items-center space-y-4 font-normal text-2xl'>
                <Link className='bg-orange font-extrabold text-xl text-black px-12 py-[.3rem] rounded-[35px] shadow-xl lg:px-[5.3rem] lg:py-4' onClick={handlePayment}>پرداخت</Link>
              </div>
            )}

          </div>
        </footer>
      </div>
    </div>
  )
}
