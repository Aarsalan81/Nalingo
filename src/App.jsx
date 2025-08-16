import { useEffect, useState, Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Cookies from 'js-cookie'

import './App.css'
import CoursesPage from './Pages/CoursesPage'
import Home from './Pages/Home'
import Masters from './Pages/Masters'
import SingleMaster from './Pages/SingleMaster'
import SearchResoults from './Pages/SearchResoults'
import AboutUsPage from './Pages/AboutUsPage'
import ContactUs from './Pages/ContactUs'
// import Questions from './Pages/Questions'
import ShoppingCartPage from './Pages/ShoppingCartPage'
import LoginPage from './Pages/LoginPage'
import SignupStudent from './Pages/SignupStudent'
import UserPanel from './Pages/UserPanel/UserPanel'
import SingleCourse from './Pages/SingleCourse'
import FilterCoursesByLanguage from './Pages/FilterCoursesByLanguage'
import ScrollToTop from './Components/ScrollToTop'
import PaymentResult from './Pages/PaymentResult'
import ChatRoom from './Pages/ChatRoom'

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  useEffect(() => {
    const interval = setInterval(() => {
      const token = Cookies.get("user_data")
      if (token) {
        setIsLoggedIn(true)
      } else {
        setIsLoggedIn(false)
      }
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/payment-result" element={<PaymentResult />} />
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/single-course/:courseUUID" element={<SingleCourse />} />
          <Route path="/courses-language/:language" element={<FilterCoursesByLanguage />} />
          <Route path="/masters" element={<Masters />} />
          <Route path="/masters/single-master/:teacherUUID" element={<SingleMaster />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/contact-us" element={<ContactUs />} />
          {/* <Route path="/frequently-asked-questions" element={<Questions />} /> */}
          <Route path="/search-results" element={<SearchResoults />} />
          <Route path="/shopping-cart" element={<ShoppingCartPage />} />
          <Route path="/video-call/:roomid" element={<ChatRoom />}/>

          {!isLoggedIn && (
            <>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/sign-up-student" element={<SignupStudent />} />
            </>
          )}

          {isLoggedIn && (
            <Route path="/userpanel/*" element={<UserPanel />} />
          )}
        </Routes>
      </BrowserRouter>
    </>

  )
}

