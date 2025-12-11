import React from "react";

const Header = () => {
  return (
    <div>
      {/*==================== Preloader Start ====================*/}
      {/* <div className="preloader">
        <div className="cssload-loading"><i></i><i></i><i></i><i></i></div>
      </div> */}
      {/*==================== Preloader End ====================*/}

      {/* ========================== Settings Panel start ==================================== */}
      {/* <div className="settings-panel position-fixed top-50 translate-middle-y tw-z-999 d-flex align-items-center">
        <button
          type="button"
          className="settings-button tw-w-12 tw-h-12 bg-main-600 text-white hover-bg-main-800 tw-duration-100 d-flex justify-content-center align-items-center"
        >
          <i className="ph-fill ph-gear-six setting-icon tw-text-2xl tw-leading-none animation-rotate tw-w-6 tw-h-6"></i>
          <i className="ph-bold ph-x close-icon tw-text-2xl tw-leading-none tw-w-6 tw-h-6"></i>
        </button>

        <div className="settings-panel__content bg-white tw-px-6 tw-py-13 d-flex flex-column tw-gap-10 scroll-sm overflow-y-auto">
          <div className="d-flex flex-column tw-gap-10">
            <div>
              <h6 className="settings-panel__title text-center tw-mb-6 text-uppercase">
                Cursor
              </h6>
              <div className="settings-panel__buttons cursor__buttons d-flex tw-gap-4">
                <button
                  type="button"
                  className="settings-panel__button cursor-animate bg-main-two-600 hover-bg-main-600 tw-duration-300 text-white tw-text-base tw-py-305 tw-px-3 fw-medium active-scale-094 flex-grow-1 active"
                >
                  Animate
                </button>
                <button
                  type="button"
                  className="settings-panel__button cursor-default bg-main-two-600 hover-bg-main-600 tw-duration-300 text-white tw-text-base tw-py-305 tw-px-3 fw-medium active-scale-094 flex-grow-1"
                >
                  Default
                </button>
              </div>
            </div>

            <div>
              <h6 className="settings-panel__title text-center tw-mb-6 text-uppercase">
                Direction
              </h6>
              <div className="settings-panel__buttons d-flex tw-gap-4">
                <button
                  type="button"
                  className="settings-panel__button direction-ltr bg-main-two-600 hover-bg-main-600 tw-duration-300 text-white tw-text-base tw-py-305 tw-px-3 fw-medium active-scale-094 flex-grow-1 active"
                >
                  LTR
                </button>
                <button
                  type="button"
                  className="settings-panel__button direction-rtl bg-main-two-600 hover-bg-main-600 tw-duration-300 text-white tw-text-base tw-py-305 tw-px-3 fw-medium active-scale-094 flex-grow-1"
                >
                  RTL
                </button>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      {/* ========================== Settings Panel end ==================================== */}

      {/*==================== Overlay Start ====================*/}
      <div className="overlay" />
      {/*==================== Overlay End ====================*/}

      {/*==================== Sidebar Overlay End ====================*/}
      <div className="side-overlay" />
      {/*==================== Sidebar Overlay End ====================*/}

      {/* Custom Toast Message start */}
      <div id="toast-container" />
      {/* Custom Toast Message End */}

      {/* ==================== Scroll to Top End Here ==================== */}
      <div className="progress-wrap">
        <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
          <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
        </svg>
      </div>
      {/* ==================== Scroll to Top End Here ==================== */}

      {/* Custom Cursor Start */}
      <div className="cursor" />
      <span className="dot" />
      {/* Custom Cursor End */}

      {/* ==================== Mobile Menu Start Here ==================== */}
      <div className="mobile-menu d-lg-none d-block scroll-sm position-fixed bg-white tw-w-300-px tw-h-screen overflow-y-auto tw-p-6 tw-z-999 tw--translate-x-full tw-pb-68 ">

    <button type="button" className="close-button position-absolute tw-end-0 top-0 tw-me-2 tw-mt-2 tw-w-605 tw-h-605 rounded-circle d-flex justify-content-center align-items-center text-neutral-900 bg-neutral-200 hover-bg-neutral-900 hover-text-white"> 
        <i className="ph ph-x"></i>
    </button>

    <div className="mobile-menu__inner">
        <a href="index.html" className="mobile-menu__logo">
            <img src="assets/images/logo/logo.png" alt="Logo"/>
        </a>
        <div className="mobile-menu__menu">
            
<ul className="nav-menu d-lg-flex align-items-center nav-menu--mobile d-block tw-mt-8">
    <li className="nav-menu__item">
        <a href="/"
            className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100">Home</a>
    </li> 
    <li className="nav-menu__item">
        <a href="/letter"
            className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100">Letter</a>
    </li> 
    <li className="nav-menu__item has-submenu position-relative">
        <a href="javascript:void(0)"
            className="nav-menu__link hover--translate-y-1 tw-pe-5 text-heading tw-py-9 fw-semibold w-100">Books & Booklets</a>
        <ul
            className="nav-submenu scroll-sm position-absolute tw-start-0 top-100 tw-w-max bg-white tw-rounded-md overflow-y-auto tw-p-2 tw-mt-4 tw-duration-200 tw-z-99">
            <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                <a href="/book"
                    className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded">
                    Books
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
                <a href="/littlefox"
                    className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded">
                    Little Foxes
                </a>
            </li>
            <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                <a href="/fiveloaves"
                    className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded">
                   5 Loaves 2 Fish
                </a>
            </li>
            <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                <a href="/bibletresaure"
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
            className="nav-menu__link hover--translate-y-1 tw-pe-5 text-heading tw-py-9 fw-semibold w-100">Audio & Videos</a>
        <ul
            className="nav-submenu scroll-sm position-absolute tw-start-0 top-100 tw-w-max bg-white tw-rounded-md overflow-y-auto tw-p-2 tw-mt-4 tw-duration-200 tw-z-99">
            <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                <a href="/audio"
                    className="nav-submenu__link hover-bg-neutral-200 text-heading fw-semibold w-100 d-block tw-py-2 tw-px-305 tw-rounded">
                    Audio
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
        <a href="article"
            className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100">Article</a>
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
        <a href="contact"
            className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100">Contact</a>
    </li>
</ul>
 
        </div>
        <a href="register.html" className="btn btn-main-two hover-style-two button--stroke d-sm-none d-inline-flex align-items-center justify-content-center tw-gap-5 group active--translate-y-2 tw-px-8 rounded-pill tw-mt-6" data-block="button">
            <span className="button__flair"></span>
            <span className="button__label">Sign Up Now</span>
        </a>
    </div>
</div>
      {/* ==================== Mobile Menu End Here ==================== */}

      <div id="smooth-wrapper">
        {/* ==================== Header Two Start Here ==================== */}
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
        <a href="/letter"
            className="nav-menu__link hover--translate-y-1 text-heading tw-py-9 fw-semibold w-100">Letter</a>
    </li>   

  
    <li className="nav-menu__item has-submenu position-relative">
        <a href="javascript:void(0)"
            className="nav-menu__link hover--translate-y-1 tw-pe-5 text-heading tw-py-9 fw-semibold w-100">Books & Booklets</a>
        <ul
            className="nav-submenu scroll-sm position-absolute tw-start-0 top-100 tw-w-max bg-white tw-rounded-md overflow-y-auto tw-p-2 tw-mt-4 tw-duration-200 tw-z-99">
            <li className="nav-submenu__item d-block tw-rounded tw-duration-200 position-relative">
                <a href="/book"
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
                <a href="/littlefox"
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
                <a href="/bibletresaure"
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

                        <a href="#"
                            className="hover--translate-y-1 active--translate-y-scale-9 btn button--stroke d-lg-flex d-none align-items-center justify-content-center tw-gap-5 group active--translate-y-2 px-xxl-5 px-xl-4 px-3 tw-py-405 fw-medium rounded-pill btn-main hover-style-one common-shadow-inset-one"
                            data-block="button">
                            <span className="button__flair"></span>
                            <span className="button__label">Explore</span>
                        </a>
                    </div>
                    <button type="button" className="toggle-mobileMenu leading-none d-lg-none text-neutral-800 tw-text-9">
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
