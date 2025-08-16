import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import DatePicker from "react-multi-date-picker"
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"
import { useFormik } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'
import Cookies from 'js-cookie'


export default function TeacherAccounting() {

  const [teacherUUID, setTeacherUUID] = useState('')
  const [response, setResponse] = useState(null)


  const num = 2

  useEffect(() => {
    const token = Cookies.get('user_data')
    // axios.get('http://localhost:5000/api/teachers/profile', {
    //   headers: {
    //     Authorization: `Bearer ${token}`
    //   }
    // }).then(res => {
    //   setTeacherUUID(res.data.teacherDetail.teacherUUID)
    // }).catch(err => {
    //   alert(err.response?.data?.message)
    // })

    axios.get(`https://api.nalingo.com/api/teachers/accounting`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then(res => {
      console.log(res)
    }).catch(err => {
      alert(err.response?.data?.message)
    })
  })

  // const calenderFormik = useFormik({
  //   initialValues: {
  //     periodStartDate: null,
  //     periodEndDate: null
  //   },

  //   validationSchema: Yup.object({
  //     periodStartDate: Yup.date().nonNullable().required('تاریخ شروع الزامی است'),
  //     periodEndDate: Yup.date().nonNullable().required('تاریخ پایان الزامی است')
  //   }),

  //   onSubmit: values => {
  //     axios
  //     console.log(values.periodStartDate.toLocaleDateString("fa-IR"))
  //     console.log(values.periodEndDate.toLocaleDateString("fa-IR"))
  //   }
  // })
  // /api/payments/teacher body
  return (


    <>
      <div className='text-2xl'>

        <section className='bg-gray flex items-center justify-between mb-4 sticky -top-6'>
          <h1>حسابداری </h1>
          <span>( قیمت ها به تومان می باشد.)</span>
        </section>
        <hr />
        <div>

          <section className='bg-lightViolet flex justify-around flex-wrap gap-y-12 gap-x-6 py-12 my-4 rounded-[30px] shadow-md font-normal'>
            <div className='text-center space-y-8'>
              <p className='text-4xl text-blue'>60.000.000</p>
              <p className='text-[32px]'>درآمد کل</p>
            </div>
            <div className='text-center space-y-8'>
              <p className='text-4xl text-blue'>60.000.000</p>
              <p className='text-[32px]'>درآمد ناخالص</p>
            </div>
            <div className='text-center space-y-8'>
              <p className='text-4xl text-blue'>60.000.000</p>
              <p className='text-[32px]'>مانده حساب</p>
            </div>
            <div className='text-center space-y-8'>
              <p className='text-4xl text-blue'>60.000.000</p>
              <p className='text-[32px]'>دریافت کل</p>
            </div>
          </section>
          <hr />
          <section className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100 mt-4">
            <table className="table border-separate border-spacing-x-8 border-spacing-y-4">
              {/* head */}
              <thead>
                <tr className='bordered text-2xl'>
                  <th className='text-start font-normal'>نام دوره</th>
                  <th className='text-start font-normal'>قیمت دوره</th>
                  <th className='text-start font-normal'>درصد سایت</th>
                  <th className='font-normal'>تعداد دانشجویان</th>
                  <th className='font-normal'>قیمت ناخالص</th>
                  <th className='font-normal'>قیمت خالص</th>
                </tr>
              </thead>
              <tbody>
                {/* row 1 */}
                {Array.from({ length: num }, (_, index) => (
                  <tr key={index} className='border text-2xl'>
                    <td>دوره زبان فشرده حرفه ای </td>
                    <td>6.000.000</td>
                    <td>10%</td>
                    <td className='text-center'>21</td>
                    <td className='text-center'>60.000.000</td>
                    <td className='text-center'>60.000.000</td>
                  </tr>

                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td>تمام دوره ها</td>
                  <td>6.000.000</td>
                  <td>10%</td>
                  <td className='text-center'>21</td>
                  <td className='text-center'>60.000.000</td>
                  <td className='text-center'>60.000.000</td>
                </tr>
              </tfoot>
            </table>
          </section>
          <hr className='mt-4' />
          {/* <section className='flex justify-between py-6'>
            <h2>واریزی ها</h2>
            <form onSubmit={calenderFormik.handleSubmit}>
              <div className='flex items-center gap-x-2'>
                <div>
                  <span>از:</span>
                  <DatePicker
                    value={calenderFormik.values.periodStartDate}
                    onChange={date => calenderFormik.setFieldValue("periodStartDate", date?.format())}
                    calendar={persian} 
                    locale={persian_fa} 
                    calendarPosition="bottom-center"
                    placeholder="تاریخ شروع"
                    className="bg-white rounded-[30px] w-44 shadow-xl p-2 text-base"
                    style={{ width: '11rem' }}
                  />
                  {calenderFormik.touched.periodStartDate && calenderFormik.errors.periodStartDate && (
                    <div className='text-red text-base'>{calenderFormik.errors.periodStartDate}</div>
                  )}
                </div>
                <div>
                  <span>تا:</span>
                  <DatePicker
                    value={calenderFormik.values.periodEndDate}
                    onChange={date => calenderFormik.setFieldValue("periodEndDate", date?.format())}
                    calendar={persian} 
                    locale={persian_fa} 
                    calendarPosition="bottom-center"
                    placeholder="تاریخ پایان"
                    className="bg-white rounded-[30px] shadow-xl p-2 text-base"
                    style={{ width: '11rem' }}
                  />
                  {calenderFormik.touched.periodEndDate && calenderFormik.errors.periodEndDate && (
                    <div className='text-red text-base'>{calenderFormik.errors.periodEndDate}</div>
                  )}
                </div>
                <button type='submit' className='bg-yellow rounded-2xl px-4'>تایید</button>
                
              </div>
            </form>
          </section>
          <hr />
          <section className='py-4 overflow-x-auto'>
            <table className="table border-separate border-spacing-x-10 border-spacing-y-4">
              <thead>
                <tr className='bordered text-2xl'>
                  <th className='text-start font-normal'>تاریخ واریز</th>
                  <th className='text-start font-normal'>مبلغ واریزی</th>
                  <th className='text-start font-normal'>وضعیت واریزی</th>
                  <th className='font-normal'>قیمت ناخالص</th>
                  <th className='font-normal'>قیمت خالص</th>
                  <th className='font-normal text-right'>لینک تراکنش</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: num }, (_, index) => (
                  <tr key={index} className='border text-2xl'>
                    <td>1404/4/20</td>
                    <td className='text-modal-background'>6.000.000</td>
                    <td className='text-red'>کنسل شده</td>
                    <td className='text-center'>60.000.000</td>
                    <td className='text-center'>60.000.000</td>
                    <td className='text-center'>
                      <a href='#' className='inline-block w-[10rem] whitespace-nowrap overflow-hidden text-ellipsis'>jjbfhbldidbgdlnhjhjbdbbhdsbkhkd</a>
                    </td>
                  </tr>

                ))}
              </tbody>

            </table>
          </section>
          <hr />
          <section className='py-4'>
            <h2>دوره ها در این تاریخ</h2>
            <table className="table table-fixed w-full border-separate border-spacing-x-8 border-spacing-y-4 mt-4">
              <thead>
                <tr className='bordered text-2xl'>
                  <th className='text-start font-normal'>نام دوره</th>
                  <th className='text-start font-normal'>قیمت دوره</th>
                  <th className='text-start font-normal'>تعداد دانشجویان</th>
                  <th className='font-normal'>قیمت ناخالص</th>
                  <th className='font-normal'>قیمت خالص</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: num }, (_, index) => (
                  <tr key={index} className='border text-2xl'>
                    <td>دوره زبان فشرده حرفه ای </td>
                    <td className='text-center'>6.000.000</td>
                    <td className='text-center'>21</td>
                    <td className='text-center'>60.000.000</td>
                    <td className='text-center'>60.000.000</td>
                  </tr>

                ))}
              </tbody>

            </table>
          </section> */}
        </div>
      </div>
    </>
  )
}
