import React,{ useState }  from 'react'
import Select from "react-dropdown-select";
import { FaYoutube } from "react-icons/fa";
import { DiAndroid } from "react-icons/di";
import { AiFillSpotify } from "react-icons/ai";

const Footer = () => {
    const [language, setLanguage] = useState("");
    const [groupLink, setGroupLink] = useState("");
   
  return (
    < >
       <section className="features-four">
    <div className="py-120 tw-mx-48-px position-relative">
        <img src="assets/images/bg/mash-gradient-bg2.png" alt="Mash Gradient BG" className="w-100 h-100 position-absolute top-0 tw-start-0 z-n1"/>
        
        <div className="max-w-1820-px mx-auto">
            <div className="container">
                 
    
                <div className="row g-32-px">
                    <div className='col-md-6'>
                        <div className='features-four-item bg-white tw-rounded-40-px tw-px-54-px  pt-5  pb-5 position-relative ' data-aos="fade-up" data-aos-anchor-placement="top-bottom" data-aos-duration="800">
                            <div className='card-body'>
                                <h5 className="tw-mb-4 fw-semibold    ">Join our "Bible Treasures" <span className='text-success'>WhatsApp group </span> to receive R. Stanley's Corrective Bible Teaching Daily</h5>
                                
                               

                                <select 
                                className="form-select tw-mb-4" 
                                aria-label="Select Language" 
                                value={language}
                                onChange={(e)=>setLanguage(e.target.value)}> 
                                    <option value="" disabled>Select Language</option>
                                    <option value="1">Hindi </option>
                                    <option value="2">English</option>
                                    <option value="3">English-Tamil</option>
                                </select>

                                {language == "1" &&(
                                       <div className="p-3 bg-light border rounded d-flex flex-row align-items-center justify-content-between tw-gap-2 border-primary">
                                        <h5>Join now on </h5>
                                        <a href='https://chat.whatsapp.com/ID6INfuyfZTFj6WbFtckE7' className='btn btn-primary rounded-pill'>Hindi</a>
                                        
                                        </div>
                                    )}

                                    {language == "2" &&(
                                       <div className="p-3 bg-light border rounded d-flex flex-row align-items-center justify-content-between tw-gap-2 border-primary">
                                        <h5>Join now on </h5>
                                        <a href='https://chat.whatsapp.com/LkQFnJMphJ0KJ1BBCxniVJ?mode=ems_copy_t' className='btn btn-primary rounded-pill'>English</a>
                                        
                                        </div>
                                    )}

                                    {language == "3" &&(
                                       <div className="p-3 bg-light border rounded d-flex flex-row align-items-center justify-content-between tw-gap-2 border-primary">
                                        <h5>Join now on </h5>
                                        <a href='https://chat.whatsapp.com/HBLad2PyJSS9douYjihuNH' className='btn btn-primary rounded-pill'>English - Tamil</a>
                                        
                                        </div>
                                    )}
                            </div>
                            
                        </div>
                    </div>
                    <div className='col-md-6'>
                        <div className='features-four-item bg-white tw-rounded-40-px tw-px-54-px  pt-5  pb-5 position-relative ' data-aos="fade-up" data-aos-anchor-placement="top-bottom" data-aos-duration="800">
                            <div className='card-body'>
                                <h5 className="tw-mb-4 fw-semibold    ">Join our "Bible Treasures" <span className='text-success'>WhatsApp group </span> to receive Better Everyday Devotionals</h5>
                                <select 
                                className="form-select tw-mb-4" 
                                aria-label="Select Language" 
                                value={groupLink}
                                onChange={(e)=>setGroupLink(e.target.value)}
                                > 
                                    <option value="" disabled >Select Language</option>
                                    <option value="1">English </option>
                                    <option value="2">Tamil</option>
                                    <option value="3">Kannada</option>
                                    <option value="4">Telugu</option>
                                    <option value="5">Hindi</option>
                                </select>

                                {groupLink == "1" &&(
                                       <div className="p-3 bg-light border rounded d-flex flex-row align-items-center justify-content-between tw-gap-2 border-primary">
                                        <h5>Join now on </h5>
                                        <a href='https://chat.whatsapp.com/F2YQVddZ5gW7y8xE2Uhdyd' className='btn btn-primary rounded-pill'>English</a>
                                        
                                        </div>
                                    )}

                                    {groupLink == "2" &&(
                                       <div className="p-3 bg-light border rounded d-flex flex-row align-items-center justify-content-between tw-gap-2 border-primary">
                                        <h5>Join now on </h5>
                                        <a href='https://chat.whatsapp.com/Ep7MNEYrmzv04SklvCJRj2' className='btn btn-primary rounded-pill'>Tamil</a>
                                        
                                        </div>
                                    )}

                                    {groupLink == "3" &&(
                                       <div className="p-3 bg-light border rounded d-flex flex-row align-items-center justify-content-between tw-gap-2 border-primary">
                                        <h5>Join now on </h5>
                                        <a href='https://chat.whatsapp.com/EKSxobEtnDz9wgkDid9eo6' className='btn btn-primary rounded-pill'>Kannada</a>
                                        
                                        </div>
                                    )}
                                    {groupLink == "4" &&(
                                       <div className="p-3 bg-light border rounded d-flex flex-row align-items-center justify-content-between tw-gap-2 border-primary">
                                        <h5>Join now on </h5>
                                        <a href='https://chat.whatsapp.com/L2QILE1tSgk8Tn15Oop6F4' className='btn btn-primary rounded-pill'>Telugu</a>
                                        
                                        </div>
                                    )}
                                    {groupLink == "5" &&(
                                       <div className="p-3 bg-light border rounded d-flex flex-row align-items-center justify-content-between tw-gap-2 border-primary">
                                        <h5>Join now on </h5>
                                        <a href='https://chat.whatsapp.com/GfgTROhoEBoIoTECa2IKJ6' className='btn btn-primary rounded-pill'>Hindi</a>
                                        
                                        </div>
                                    )}
                            </div>
                            
                        </div>
                    </div>
                    <div className='col-md-6'>
                        <div className='features-four-item bg-white tw-rounded-40-px tw-px-54-px  pt-5  pb-5   ' data-aos="fade-up" data-aos-anchor-placement="top-bottom" data-aos-duration="800">
                            <div className='card-body text-center' >
                                <h5 className="tw-mb-4 fw-semibold    ">Subscribe for R. Stanley's Online Letters</h5>
                                
                                <a href="http://groups.google.com/group/news_stanleyonbible/boxsubscribe" className='btn btn-primary rounded-pill'>Online Letter</a>

                                 
                            </div>
                            
                        </div>
                    </div>
                    <div className='col-md-6'>
                        <div className='features-four-item bg-white tw-rounded-40-px tw-px-54-px  pt-5  pb-5 position-relative ' data-aos="fade-up" data-aos-anchor-placement="top-bottom" data-aos-duration="800">
                            <div className='card-body text-center' >
                                <h5 className="tw-mb-4 fw-semibold    ">Subscribe for R. Stanley's Devotionals</h5>
                                
                                <a href="http://groups.google.com/group/stanleyonbible/boxsubscribe" className='btn btn-primary rounded-pill'>Devotionals</a>

                                 
                            </div>
                            
                        </div>
                    </div>
                     
                     
                </div>
    
            </div>
        </div>
    </div>
</section>
<section className="footer-three bg-pink-more-light bg-neutral-light">
    <div className="pt-5 pb-2 ps-4 pe-4">
        <div className="container">
            <div className="row gy-5">
                <div className="col-xl-12 col-sm-12 col-xs-12" data-aos="fade-up" data-aos-duration="500">
                     <h5 className="fw-medium tw-mb-4 splitTextStyleOne">About the Author</h5>
                     <p className="text-neutral-600 text-justify">
                        R. Stanley is an Indian Postgraduate Building Engineer, from IIT Chennai, turned Bible Teacher. His spoken and written materials are Rich in Biblical content, Sound in Doctrine, Balanced in emphasis and Down-to-Earth practical. All through his ministerial years he has been writing, mostly to edify God’s people. He has authored over 30 books, of which his 432-page Daily Devotional, BETTER EVERYDAY and 416-page PRAYER EVERYDAY are classics. He founded the Blessing Youth Mission in 1971 and retired from the administrative leadership in 2003.
                     </p>
                </div>
                <div className="col-xl-4 col-sm-4 col-xs-12" data-aos="fade-up" data-aos-duration="600">
                    <div className="">
                        <h5 className="fw-medium tw-mb-4 splitTextStyleOne">Mail Us</h5>
                        <ul className="d-flex flex-column tw-gap-1">
                            <li>
                                <a href="mailto:stanleyonbible@hotmail.com" className="hover-arrow-start text-neutral-600 hover-text-heading hover-underline hover--translate-y-1 active--translate-y-scale-9 fw-bold">stanleyonbible@hotmail.com</a>
                            </li>
                            <li>
                                <a href="mailto:evangelinestanley1@gmail.com" className="hover-arrow-start text-neutral-600 hover-text-heading hover-underline hover--translate-y-1 active--translate-y-scale-9 fw-bold">evangelinestanley1@gmail.com</a>
                            </li>
                            <li>
                                <a href="mailto:manoramya1983@gmail.com" className="hover-arrow-start text-neutral-600 hover-text-heading hover-underline hover--translate-y-1 active--translate-y-scale-9 fw-bold">manoramya1983@gmail.com</a>
                            </li>
                             
                        </ul>
                        <h5 className="fw-medium tw-mb-4 tw-mt-4 splitTextStyleOne">Call Us</h5>
                        <ul className="d-flex flex-column tw-gap-1">
                            <li>
                                <a href="mailto:stanleyonbible@hotmail.com" className="hover-arrow-start text-neutral-600 hover-text-heading hover-underline hover--translate-y-1 active--translate-y-scale-9 fw-bold">+91 98437 07600</a>
                            </li>
                            <li>
                                <a href="mailto:evangelinestanley1@gmail.com" className="hover-arrow-start text-neutral-600 hover-text-heading hover-underline hover--translate-y-1 active--translate-y-scale-9 fw-bold">+91 98430 11943</a>
                            </li>
                            <li>
                                <a href="mailto:manoramya1983@gmail.com" className="hover-arrow-start text-neutral-600 hover-text-heading hover-underline hover--translate-y-1 active--translate-y-scale-9 fw-bold">+91 88610 69962</a>
                            </li>
                             
                        </ul>
                    </div>
                </div>
                <div className="col-xl-3 col-sm-4 col-xs-6" data-aos="fade-up" data-aos-duration="700">
                    <div className="">
                        <h5 className="fw-medium tw-mb-8 splitTextStyleOne">Follow Us </h5>
                        <ul className="d-flex flex-column tw-gap-4">
                            <li>
                               <a href="https://www.youtube.com/channel/UCxr4LtJI91aExo5yfo0ROXA/playlists" className="hover-arrow-start text-neutral-600 hover-text-heading hover-underline hover--translate-y-1 active--translate-y-scale-9 fw-bold">   <FaYoutube size={22} /> Youtube</a>
                            </li>
                            <li>
                                <a href="https://play.google.com/store/apps/details?id=com.alwin.bettereverydayv2" className="hover-arrow-start text-neutral-600 hover-text-heading hover-underline hover--translate-y-1 active--translate-y-scale-9 fw-bold"><DiAndroid size={22} /> Android App</a>
                            </li>
                            <li>
                                <a href="https://open.spotify.com/show/1Ug52RnpK0JgIPXeyOkQ9i" className="hover-arrow-start text-neutral-600 hover-text-heading hover-underline hover--translate-y-1 active--translate-y-scale-9 fw-bold"><AiFillSpotify size={22}/> Spotify</a>
                            </li>
                           
                        </ul>
                    </div>
                </div>
                {/* <div className="col-xl-2 col-sm-4 col-xs-6" data-aos="fade-up" data-aos-duration="800">
                    <div className="">
                        <h5 className="fw-medium tw-mb-8 splitTextStyleOne">Service</h5>
                        <ul className="d-flex flex-column tw-gap-4">
                            <li>
                                <a href="javascript:void(0)" className="hover-arrow-start text-neutral-600 hover-text-heading hover-underline hover--translate-y-1 active--translate-y-scale-9 fw-bold">Software Development</a>
                            </li>
                            <li>
                                <a href="javascript:void(0)" className="hover-arrow-start text-neutral-600 hover-text-heading hover-underline hover--translate-y-1 active--translate-y-scale-9 fw-bold">Cloud Services</a>
                            </li>
                            <li>
                                <a href="javascript:void(0)" className="hover-arrow-start text-neutral-600 hover-text-heading hover-underline hover--translate-y-1 active--translate-y-scale-9 fw-bold">AI Machine Learning</a>
                            </li>
                            <li>
                                <a href="javascript:void(0)" className="hover-arrow-start text-neutral-600 hover-text-heading hover-underline hover--translate-y-1 active--translate-y-scale-9 fw-bold">Data Security</a>
                            </li>
                            <li>
                                <a href="javascript:void(0)" className="hover-arrow-start text-neutral-600 hover-text-heading hover-underline hover--translate-y-1 active--translate-y-scale-9 fw-bold">Software Development</a>
                            </li>
                        </ul>
                    </div>
                </div> */}
                <div className="col-xl-5 col-lg-6" data-aos="fade-up" data-aos-duration="900">
                    <div className="ps-xl-5">
                        <h5 className="fw-medium tw-mb-8 splitTextStyleOne">For ordering hard copies of our Books & Booklets:-</h5>
                        <p>Please send us these details as a single message to Mr. Chinnu (99949 04808) or Mrs. Evangeline (98430 11943)</p>
                        <ul style={{ listStyleType: "disc", paddingLeft: "20px" }} className='pt-2'>
    <li>YOUR NAME</li>
    <li>ADDRESS</li>
    <li>PINCODE</li>
    <li>MOBILE NUMBER</li>
    <li>BOOK TITLE</li>
    <li>LANGUAGE</li>
    <li>NUMBER OF COPIES</li>
    <li>PREFERRED TRANSPORT: Courier, Parcel, Speed Post or Regd Parcel?</li>
</ul>
                        {/* <a href="index.html" className="link hover--translate-y-1 active--translate-y-scale-9 tw-mb-10">
                            <img src="assets/images/logo/logo-three.png" alt=""/>
                        </a>
                        <form action="#" className="d-flex flex-md-row flex-column tw-gap-5 form-submit">
                            <div className="position-relative flex-grow-1">
                                <input type="email" className="tw-h-14 tw-rounded-lg bg-white tw-ps-12 border border-transparent focus-border-main-600 text-heading focus-outline-0 w-100 tw-pe-6" placeholder="Email Address" required/>
                                <span className="text-heading tw-text-lg position-absolute top-50 tw-start-0 tw--translate-y-50 tw-ms-5 d-flex">
                                    <i className="ph ph-envelope-simple"></i>
                                </span>
                            </div>
                            <button type="submit" className="btn btn-main hover-style-one button--stroke d-inline-flex align-items-center justify-content-center tw-gap-2 group active--translate-y-2 fw-semibold flex-shrink-0 hover--translate-y-1 active--translate-y-scale-9" data-block="button">
                                <span className="button__flair"></span>
                                <span className="button__label">Sign Up</span>
                                <span className="text-white tw-text-sm tw-rounded d-flex justify-content-center align-items-center position-relative group-hover-text-main-600 tw-duration-500">
                                    <i className="ph-bold ph-caret-right"></i>
                                </span>
                            </button>
                        </form> */}
                        {/* <p className="text-heading fw-semibold tw-mt-9">By subscribing, you're accept
                            <a href="javascript:void(0)" className="text-heading text-decoration-underline hover-text-main-600 hover--translate-y-1 active--translate-y-scale-9">Privacy Policy</a>
                        </p> */}
                    </div>
                </div>
            </div>
        </div>
    </div>

     
    <div className="container">
     
        <div className="border-top border-neutral-200 border-0 tw-py-8">
            <div className="container container-two">
                <div className="d-flex align-items-center justify-content-between tw-gap-4 flex-wrap">
                    <p className="text-heading text-line-1 fw-semibold"> 
                        &copy; Copyrights 2025 
                        {/* <a href="https://themeforest.net/user/wowtheme7" className="fw-bold text-gradient-teal hover-underline hover--translate-y-1 active--translate-y-scale-9">WowTheme7</a> */}
                         -   All Rights Reserved by StanleyOnBible
                    </p>
                    {/* <div className="d-flex align-items-center tw-gap-6">
                        <a href="javascript:void(0)" className="text-neutral-600 fw-semibold hover-text-heading hover-text-neutral-900 hover-underline hover--translate-y-1 active--translate-y-scale-9">Faqs</a>
                        <a href="javascript:void(0)" className="text-neutral-600 fw-semibold hover-text-heading hover-text-neutral-900 hover-underline hover--translate-y-1 active--translate-y-scale-9">Setting</a>
                        <a href="javascript:void(0)" className="text-neutral-600 fw-semibold hover-text-heading hover-text-neutral-900 hover-underline hover--translate-y-1 active--translate-y-scale-9">Privacy</a>
                        <a href="contact" className="text-neutral-600 fw-semibold hover-text-heading hover-text-neutral-900 hover-underline hover--translate-y-1 active--translate-y-scale-9">Contact</a>
                    </div> */}
                </div>
            </div>
        </div>
    </div>
 
</section>
    </>
  )
}

export default Footer
