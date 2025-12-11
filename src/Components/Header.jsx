// src/Components/Header.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null); // track open submenu by key

  const toggleMobile = () => setMobileOpen((s) => !s);
  const closeMobile = () => setMobileOpen(false);

  const toggleSubmenu = (key) =>
    setOpenSubmenu((prev) => (prev === key ? null : key));

  const showLoader = () => {
  const L = document.querySelector(".typing-loader-wrapper");
  if (!L) return;
  L.classList.remove("loader-hide");
  L.classList.add("loader-show");

  // Fallback: hide after 1.8s in case location-change hook isn't present
  setTimeout(() => {
    L.classList.remove("loader-show");
    L.classList.add("loader-hide");
  }, 1800);
};


  return (
    <div>
      <div className="overlay" />
      <div className="side-overlay" />
      <div id="toast-container" />
      <div className="progress-wrap"> ... </div>
      <div className="cursor" />
      <span className="dot" />

      {/* ==================== Mobile Menu Start Here ==================== */}
      <div
        className={
          "mobile-menu d-lg-none d-block scroll-sm position-fixed bg-white tw-w-300-px tw-h-screen overflow-y-auto tw-p-6 tw-z-999 tw-pb-68 " +
          (mobileOpen ? "tw-translate-x-0" : "tw--translate-x-full")
        }
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          className="close-button position-absolute tw-end-0 top-0 tw-me-2 tw-mt-2 tw-w-605 tw-h-605 rounded-circle d-flex justify-content-center align-items-center text-neutral-900 bg-neutral-200 hover-bg-neutral-900 hover-text-white"
          onClick={() => { showLoader(); closeMobile(); }}
          aria-label="Close menu"
        >
          <i className="ph ph-x"></i>
        </button>

        <div className="mobile-menu__inner">
          <Link to="/" className="mobile-menu__logo" onClick={() => { showLoader(); closeMobile(); }}>
            <img src="/assets/images/logo/logo.png" alt="Logo" />
          </Link>

          <div className="mobile-menu__menu">
            <ul className="nav-menu d-lg-flex align-items-center nav-menu--mobile d-block tw-mt-8">
              <li className="nav-menu__item">
                <Link
                  to="/"
                  className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100"
                  onClick={() => { showLoader(); closeMobile(); }}
                >
                  Home
                </Link>
              </li>

              <li className="nav-menu__item">
                <Link
                  to="/letter"
                  className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100"
                  onClick={() => { showLoader(); closeMobile(); }}
                >
                  Letter
                </Link>
              </li>

              {/* Books & Booklets (submenu) */}
              <li className="nav-menu__item has-submenu position-relative">
                <button
                  type="button"
                  className="nav-menu__link hover--translate-y-1 tw-pe-5 text-heading tw-py-9 fw-semibold w-100 d-flex justify-content-between align-items-center"
                  onClick={() => toggleSubmenu("books")}
                  aria-expanded={openSubmenu === "books"}
                >
                  <span>Books & Booklets</span>
                  <span className="ph ph-caret-down" />
                </button>

                {/* submenu - show only when openSubmenu === 'books' */}
                <ul
                  className={
                    "nav-submenu scroll-sm position-absolute tw-start-0 top-100 tw-w-max bg-white tw-rounded-md overflow-y-auto tw-p-2 tw-mt-4 tw-duration-200 tw-z-99 " +
                    (openSubmenu === "books" ? "d-block" : "d-none")
                  }
                >
                  <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                    <Link
                      to="/book"
                      className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded"
                      onClick={() => { showLoader(); closeMobile(); }}
                    >
                      Books
                    </Link>
                  </li>
                  <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                    <Link
                      to="/booklet"
                      className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded"
                      onClick={() => { showLoader(); closeMobile(); }}
                    >
                      Booklets
                    </Link>
                  </li>
                </ul>
              </li>

              {/* Study Outlines (submenu) */}
              <li className="nav-menu__item has-submenu position-relative">
                <button
                  type="button"
                  className="nav-menu__link hover--translate-y-1 tw-pe-5 text-heading tw-py-9 fw-semibold w-100 d-flex justify-content-between align-items-center"
                  onClick={() => toggleSubmenu("study")}
                  aria-expanded={openSubmenu === "study"}
                >
                  <span>Study Outlines</span>
                  <span className="ph ph-caret-down" />
                </button>

                <ul
                  className={
                    "nav-submenu scroll-sm position-absolute tw-start-0 top-100 tw-w-max bg-white tw-rounded-md overflow-y-auto tw-p-2 tw-mt-4 tw-duration-200 tw-z-99 " +
                    (openSubmenu === "study" ? "d-block" : "d-none")
                  }
                >
                  <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                    <Link
                      to="/littlefox"
                      className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded"
                      onClick={() => { showLoader(); closeMobile(); }}
                    >
                      Little Foxes
                    </Link>
                  </li>
                  <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                    <Link
                      to="/fiveloaves"
                      className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded"
                      onClick={() => { showLoader(); closeMobile(); }}
                    >
                      5 Loaves 2 Fish
                    </Link>
                  </li>
                  <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                    <Link
                      to="/bibletresaure"
                      className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded"
                      onClick={() => { showLoader(); closeMobile(); }}
                    >
                      Bible Treasures
                    </Link>
                  </li>
                  <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                    <Link
                      to="/biblepearls"
                      className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded"
                      onClick={() => { showLoader(); closeMobile(); }}
                    >
                      Bible Pearls
                    </Link>
                  </li>
                </ul>
              </li>

              {/* Audios & Videos submenu */}
              <li className="nav-menu__item has-submenu position-relative">
                <button
                  type="button"
                  className="nav-menu__link hover--translate-y-1 tw-pe-5 text-heading tw-py-9 fw-semibold w-100 d-flex justify-content-between align-items-center"
                  onClick={() => toggleSubmenu("media")}
                  aria-expanded={openSubmenu === "media"}
                >
                  <span>Audio & Videos</span>
                  <span className="ph ph-caret-down" />
                </button>

                <ul
                  className={
                    "nav-submenu scroll-sm position-absolute tw-start-0 top-100 tw-w-max bg-white tw-rounded-md overflow-y-auto tw-p-2 tw-mt-4 tw-duration-200 tw-z-99 " +
                    (openSubmenu === "media" ? "d-block" : "d-none")
                  }
                >
                  <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                    <Link
                      to="/audio"
                      className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded"
                      onClick={() => { showLoader(); closeMobile(); }}
                    >
                      Audio
                    </Link>
                  </li>
                  <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                    <Link
                      to="/video"
                      className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded"
                      onClick={() => { showLoader(); closeMobile(); }}
                    >
                      Videos
                    </Link>
                  </li>
                </ul>
              </li>

              <li className="nav-menu__item">
                <Link
                  to="/article"
                  className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100"
                  onClick={() => { showLoader(); closeMobile(); }}
                >
                  Article
                </Link>
              </li>

              <li className="nav-menu__item">
                <Link
                  to="/devotional"
                  className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100"
                  onClick={() => { showLoader(); closeMobile(); }}
                >
                  Devotional
                </Link>
              </li>

              <li className="nav-menu__item">
                <Link
                  to="/answer"
                  className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100"
                  onClick={() => { showLoader(); closeMobile(); }}
                >
                  Answer
                </Link>
              </li>

              <li className="nav-menu__item">
                <Link
                  to="/contact"
                  className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100"
                  onClick={() => { showLoader(); closeMobile(); }}
                >
                  Contact
                </Link>
              </li>
            </ul>

            <Link
              to="/register"
              className="btn btn-main-two hover-style-two button--stroke d-sm-none d-inline-flex align-items-center justify-content-center tw-gap-5 group active--translate-y-2 tw-px-8 rounded-pill tw-mt-6"
              data-block="button"
              onClick={() => { showLoader(); closeMobile(); }}
            >
              <span className="button__flair" />
              <span className="button__label">Sign Up Now</span>
            </Link>
          </div>
        </div>
      </div>
      {/* ==================== Mobile Menu End Here ==================== */}

      <div id="smooth-wrapper">
       <header className="header home-two-header py-0 top-0 tw-start-0 tw-end-0 w-100 tw-z-99 tw-mt-13 position-absolute">
    <div className="container">
        <div
            className="header-box-inner py-2 py-lg-0 tw-gap-4 tw-lg-ps-12 tw-ps-6 tw-pe-705 bg-white transition-all tw-rounded-lg">
            <nav className="d-flex align-items-center justify-content-between position-relative">
                 
                <div className="logo">
                    <a href="index.html" className="link hover--translate-y-1 active--translate-y-scale-9">
                        <img src="assets/images/logo/logo-four.png" alt="Logo" className="max-w-200-px"/>
                    </a>
                </div>
                 
                <div className="header-menu d-lg-block d-none">
                     
<ul className="nav-menu d-lg-flex align-items-center tw-gap-7">
     
     <li className="nav-menu__item">
        <a href="/"
            className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100">Home</a>
    </li>   
     <li className="nav-menu__item">
        <a href="letter"
            className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100">Letter</a>
    </li>   

  
    <li className="nav-menu__item has-submenu position-relative">
        <a href="javascript:void(0)"
            className="nav-menu__link hover--translate-y-1 tw-pe-5 text-heading tw-py-9 fw-semibold w-100">Books & Booklets</a>
        <ul
            className="nav-submenu scroll-sm position-absolute tw-start-0 top-100 tw-w-max bg-white tw-rounded-md overflow-y-auto tw-p-2 tw-mt-4 tw-duration-200 tw-z-99">
            <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                <a href="book"
                    className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded">
                    Book
                </a>
            </li>
            <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                <a href="booklet"
                    className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded">
                   Booklets
                </a>
            </li>
             
        </ul>
    </li>
    <li className="nav-menu__item has-submenu position-relative">
        <a href="javascript:void(0)"
            className="nav-menu__link hover--translate-y-1 tw-pe-5 text-heading tw-py-9 fw-semibold w-100">Study Outlines</a>
        <ul
            className="nav-submenu scroll-sm position-absolute tw-start-0 top-100 tw-w-max bg-white tw-rounded-md overflow-y-auto tw-p-2 tw-mt-4 tw-duration-200 tw-z-99">
            <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                <a href="littlefox"
                    className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded">
                    Little Foxes
                </a>
            </li>
            <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                <a href="fiveloaves"
                    className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded">
                   5 Loaves 2 Fish
                </a>
            </li>
            <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                <a href="bibletresaure"
                    className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded">
                   Bible Treasures
                </a>
            </li>
            <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                <a href="biblepearls"
                    className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded">
                   Bible Pearls
                </a>
            </li>
             
        </ul>
    </li>
    <li className="nav-menu__item has-submenu position-relative">
        <a href="javascript:void(0)"
            className="nav-menu__link hover--translate-y-1 tw-pe-5 text-heading tw-py-9 fw-semibold w-100">Audios & Videos</a>
        <ul
            className="nav-submenu scroll-sm position-absolute tw-start-0 top-100 tw-w-max bg-white tw-rounded-md overflow-y-auto tw-p-2 tw-mt-4 tw-duration-200 tw-z-99">
            <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                <a href="audio"
                    className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded">
                    Audios
                </a>
            </li>
            <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                <a href="video"
                    className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded">
                    Videos
                </a>
            </li>
             
        </ul>
    </li>
     <li className="nav-menu__item">
        <a href="devotional"
            className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100">Devotional</a>
    </li>
    <li className="nav-menu__item">
        <a href="answer"
            className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100">Answer</a>
    </li>
     <li className="nav-menu__item">
        <a href="article"
            className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100">Article</a>
    </li>
    <li className="nav-menu__item">
        <a href="contact"
            className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100">Contact</a>
    </li>
</ul>
 
                </div>
                

                 
                <div className="d-flex align-items-center tw-gap-6">
                    <div className="d-flex align-items-center tw-gap-6">
                        {/* <a href="login.html"
                            className="d-flex align-items-center tw-gap-105 d-xl-flex d-none text-heading hover-text-main-600">
                            <span className="tw-text-base text-main-600 d-flex tw-leading-none">
                                <i className="ph-bold ph-user"></i>
                            </span>
                            <span className="fw-semibold tw-text-sm ">Sign in</span>
                        </a> */}

                        {/* <a href="#"
                            className="hover--translate-y-1 active--translate-y-scale-9 btn button--stroke d-lg-flex d-none align-items-center justify-content-center tw-gap-5 group active--translate-y-2 px-xxl-5 px-xl-4 px-3 tw-py-405 fw-medium rounded-pill btn-main hover-style-one common-shadow-inset-one"
                            data-block="button">
                            <span className="button__flair"></span>
                            <span className="button__label">Explore</span>
                        </a> */}
                    </div>
                   <button
                    type="button"
                    className="toggle-mobileMenu leading-none d-lg-none text-neutral-800 tw-text-9"
                    onClick={toggleMobile}
                    aria-label="Open menu"
                    aria-expanded={mobileOpen}
                  >
                    <i className="ph ph-list"></i>
                  </button>
                </div>
                
            </nav>
        </div>
    </div>
</header> 
      </div>
    </div>
  );
};

export default Header;
