# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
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
        <Route path="/frequently-asked-questions" element={<Questions />} />
        <Route path="/search-results" element={<SearchResoults />} />
        <Route path="/shopping-cart" element={<ShoppingCartPage />} />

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