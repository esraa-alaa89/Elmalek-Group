
import { handleAboutLogic } from "../handlePges/handleAboutLogic.js";
import { displayHeader } from "../handlePges/handlePagesHeader.js";
import { animateAboutPage } from "../utils/pagesAnimation/animateAbout.js";


// https://www.w3schools.com/howto/tryit.asp?filename=tryhow_js_tabs

export default function renderAboutPage(container) {

    container.innerHTML= `
    <div class="about-page">
    
        <!-- ABOUT-LAYOUT SECTION -->
        ${displayHeader('about-layout' , 'about-title' , 'who we are' , 'About El-Malek Group' , 'Aseets/images1/Blog-3.jpg' , 'about-body')};

        <!-- ABOUT-HISTORY&EVOLUTION SECTION -->
        <section class="about-body mb-5 my-5">
            <div class="container">
                <div class="row align-items-center">
                
                    <div class="col-lg-8">
                        <div class="about-content">
                            <div class="about-history">
                                <h3>About our company</h3>
                                <p class="pb-3">
                                    Established in 2017, <b>El MALEK GROUP</b> has grown into a multidisciplinary company providing comprehensive solutions in general contracting, integrated finishing works, and real estate investment. Thr class="hr-cls" ugh a structured and integrated project delivery approach, the company leverages its engineering expertise, efficient execution processes, and specialized MEP division to deliver reliable outcomes that meet client expectations and ensure long-term value.
                                </p>
                                <h3>At a Glance</h3>
                                <ul class="pb-3">
                                    <li>
                                        Dedicated MEP division covering Mechanical, Electrical, and Plumbing works.
                                    </li>
                                    <li>    
                                       Experienced technical and administrative team ensuring reliable project delivery.
                                    </li>
                                    <li>
                                        Proven track record in general contracting, integrated finishing, and real estate projects. 
                                    </li>
                                    <li>
                                        Continuous growth and evolution to meet modern construction and investment standards.
                                    </li>
                                    <li>
                                        Commitment to innovation, quality, and long-term client partnerships.
                                    </li>
                                </ul>

                            </div>

                        </div>
                    </div>

                    <div class="col-lg-4">
                        <div class="about-content">
                            <div class="about-img">
                                <img src="Aseets/imgs/logo/Picture1.webp" alt="EL-MALEK GROUP" loading="lazy">
                                <div class="about-img-overlay px-5">
                                    <i class="fa-solid fa-quote-left"></i>
                                    <p class="mb-0">
                                        Creating Modern Communities and Efficient Solutions for Today and Tomorrow
                                    </p>
                                    <i class="fa-solid fa-quote-right"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    </div>

                </div>     
            </div>
        </section>

        <!-- ABOUT HIGHLIGHTS SECTION -->
        <section class="about-highlights mb-5 my-5">
            <div class="container">
                <div class="row">
                    <div class="col-12 col-lg-6 mb-5">
                        <div class="highlight-img">
                            <img class="img-fluid" src="Aseets/s3.webp" alt />
                        </div>
                    </div>

                    <div class="col-12 col-lg-6 mb-5">
                        <div>
                            <h2>Shaping the Future of Construction & Engineering</h2>
                        </div>
                        
                        <div class="about-highlights-tabs">
                            <ul class="about-tabs-list">
                                <li>
                                    <button class="highlight-btn" data-target="vision">Our Objective</button>
                                </li>

                                <li>
                                    <button class="highlight-btn" data-target="mission">Our Goals</button>
                                </li>

                                <li>
                                    <button class="highlight-btn" data-target="values">Our Values</button>
                                </li>
                            </ul>
                        </div>

                        <hr class="hr-cls" />

                        <div class="vision-card highlight-tab-content" id="vision">
                            <div class="vision-paragraph pt-3">
                                <p>
                                    Delivering integrated solutions that create lasting value.
                                </p>
                                <ul class="vision-list highlight-list">
                                    <li>
                                        <span class="highlight-text">Engineering-driven project delivery</span>
                                    </li>

                                    <li>
                                        <span class="highlight-text">Efficient execution and MEP expertise</span>
                                    </li>
                                    <li>
                                        <span class="highlight-text">Long-term client partnerships</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        

                        <div class="mission-card highlight-tab-content" id="mission">
                            <div class="mission-paragraph pt-3">
                                <p>
                                    Building modern communities that set new standards.
                                </p>
                                <ul class="mission-list highlight-list">
                                    <li>
                                        <span class="highlight-text">High-quality construction and development</span>
                                    </li>
                                    <li>
                                        <span class="highlight-text">Local and global market leadership</span>
                                    </li>
                                    <li>
                                        <span class="highlight-text">Enhanced quality of life</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div class="values-card highlight-tab-content" id="values">
                            <div class="values-paragraph pt-3">
                                <p>
                                    Driven by principles that ensure quality, trust, and long-term success..
                                </p>
                                <ul class="values-list highlight-list">
                                   <li>
                                        <span class="highlight-text">Commitment to quality and precision</span>
                                    </li>
                                    <li>
                                        <span class="highlight-text">Integrity and transparency in every project</span>
                                    </li>
                                    <li>
                                        <span class="highlight-text">Professionalism and reliable execution</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>

        
        <!-- ABOUT-STRENGTH SECTION -->
        <section class="about-strengths m-auto mb-5 my-5">
            <div class="container">
                <div class="about-strengths-title">
                    <h3>Built to Stand Out</h3>
                </div>

                <div class="about-strengths-cards">
                    <div class="row m-auto align-items-center mb-5">

                        <div class="col-12">
                            <div class="about-strengths-card active-strengths-card py-3">
                                <div class="row m-auto align-items-center">
                                    <div class="col-lg-3">
                                        <div class="strengths-card-title">
                                            <div class="about-strengths-icon">
                                                <i class="fa-solid fa-layer-group"></i>
                                            </div>
                                            <div class="about-strengths-name">
                                                <h5>Integrated Solutions</h5>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-lg-5 px-lg-5">
                                        <div class="about-strengths-img">
                                            <img class="img-fluid" src="Aseets/images1/Service-image-6.jpg" alt="" loading="lazy">
                                        </div>
                                    </div>
                                    <div class="col-lg-4">
                                        <div class="about-strengths-info">
                                            <p>
                                                All services under one roof
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="col-12">
                            <div class="about-strengths-card py-3">
                                
                                <div class="row m-auto align-items-center">
                                    <div class="col-lg-3">
                                        <div class="strengths-card-title">
                                            <div class="about-strengths-icon">
                                                <i class="fa-solid fa-ruler-combined"></i>
                                            </div>
                                            <div class="about-strengths-name">
                                                <h5>Engineering Accuracy</h5>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-lg-5 px-lg-5">
                                        <div class="about-strengths-img">
                                            <img class="img-fluid" src="Aseets/images1/Service-image-6.jpg" alt="" loading="lazy">
                                        </div>
                                    </div>
                                    <div class="col-lg-4">
                                        <div class="about-strengths-info">
                                            <p>
                                                Designed to meet technical standards.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-12">
                            <div class="about-strengths-card py-3">
                                
                                <div class="row m-auto align-items-center">
                                    <div class="col-lg-3">
                                        <div class="strengths-card-title">
                                            <div class="about-strengths-icon">
                                                <i class="fa-solid fa-helmet-safety"></i>
                                            </div>
                                            <div class="about-strengths-name">
                                                <h5>Reliable Execution</h5>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-lg-5 px-lg-5">
                                        <div class="about-strengths-img">
                                            <img class="img-fluid" src="Aseets/images1/Service-image-6.jpg" alt="" loading="lazy">
                                        </div>
                                    </div>
                                    <div class="col-lg-4">
                                        <div class="about-strengths-info">
                                            <p>
                                                Clear planning & site supervision
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-12">
                            <div class="about-strengths-card py-3">
                                
                                <div class="row m-auto align-items-center">
                                    <div class="col-lg-3">
                                        <div class="strengths-card-title">
                                            <div class="about-strengths-icon">
                                                <i class="fa-solid fa-clock"></i>
                                            </div>
                                            <div class="about-strengths-name">
                                                <h5>On-Time Delivery</h5>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-lg-5 px-lg-5">
                                        <div class="about-strengths-img">
                                            <img class="img-fluid" src="Aseets/images1/Service-image-6.jpg" alt="" loading="lazy">
                                        </div>
                                    </div>
                                    <div class="col-lg-4">
                                        <div class="about-strengths-info">
                                            <p>
                                                Commitment to project schedules
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>

        <!-- ABOUT-AREA OF EXPERTS SECTION -->
        <section class="about-experts m-auto mb-5 my-5">
            <div class="container">
                <div class="about-experts-title">
                    <h3>Created to Support Every Vision</h3>
                </div>

                <div class="experts-cards-container">
                    <div class="row gy-3 m-auto align-items-center mb-5">

                        <div class="col-lg-6">
                            <div class="experts-card">
                                <div class="experts-card-overlay"></div>
                                <div class="experts-card-img">
                                    <img src="Aseets/images1/Lattice-Services-img5.jpg" class="experts-img img-fluid" />
                                </div>
                                <hr class="hr-cls" />
                                <div class="experts-card-text">
                                    <div class="experts-card-title">
                                        <div class="experts-card-icon">
                                            <i class="fa-solid fa-gears"></i>
                                        </div>
                                        <h5>Engineering Systems & Infrastructure</h5>
                                    </div>
                                    <div class="experts-card-desc">
                                        <p>
                                            Comprehensive systems and infrastructure works designed to support efficiency, safety, and long-term performance.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-lg-6">
                            <div class="experts-card">
                                <div class="experts-card-overlay"></div>
                                <div class="experts-card-img">
                                    <img src="Aseets/imgs/hero-bg-image.jpg" class="experts-img img-fluid" />
                                </div>
                                <hr class="hr-cls" />
                                <div class="experts-card-text">
                                    <div class="experts-card-title">
                                        <div class="experts-card-icon">
                                            <i class="fa-solid fa-helmet-safety"></i>
                                        </div>
                                        <h5>Construction & Execution</h5>
                                    </div>
                                    <div class="experts-card-desc">
                                        <p>
                                            Execution-driven construction covering structural works and integrated finishing with full quality and safety compliance
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-6">
                            <div class="experts-card">
                                <div class="experts-card-overlay"></div>
                                <div class="experts-card-img">
                                    <img src="Aseets/images1/Lattice-Services-img5.jpg" class="experts-img img-fluid" />
                                </div>
                                <hr class="hr-cls" />
                                <div class="experts-card-text">
                                    <div class="experts-card-title">
                                        <div class="experts-card-icon">
                                            <i class="fa-solid fa-chart-line"></i>
                                        </div>
                                        <h5>Development & Investment</h5>
                                    </div>
                                    <div class="experts-card-desc">
                                        <p>
                                            End-to-end development and investment solutions focused on creating sustainable, high-value assets.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-6">
                            <div class="experts-card">
                                <div class="experts-card-overlay"></div>
                                <div class="experts-card-img">
                                    <img src="Aseets/images1/Lattice-Services-img5.jpg" class="experts-img img-fluid" />
                                </div>
                                <hr class="hr-cls" />
                                <div class="experts-card-text">
                                    <div class="experts-card-title">
                                        <div class="experts-card-icon">
                                                <i class="fa-solid fa-screwdriver-wrench"></i>
                                        </div>
                                        <h5>Operation, Maintenance & Restoration</h5>
                                    </div>
                                    <div class="experts-card-desc">
                                        <p>
                                            Long-term support thr class="hr-cls" ugh maintenance, rehabilitation, and restoration solutions that extend asset life.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>


        <!-- ABOUT-QUOTE SECTION -->
        <section class="about-quote m-auto mb-5 my-5">
            <div class="container">

                <div class="quote-cards-container">
                    <div class="row gy-3 m-auto align-items-center mb-5">

                        <div class="col-lg-6">
                            <div class="quote-left-card">
                                <h5>Need Expert Architects For Your Project?</h5>
                            </div>
                        </div>
        
                        <div class="col-lg-6">
                            <div class="quote-right-card">
                                <p>
                                    We believe every project tells a story. With the trust of thousands of satisfied clients, we craft spaces that reflect unique personalities, lifestyles.
                                </p>
                                <div class="to-contact-div">
                                    <a class="to-contact-link" href="#contact">
                                        <span class="contact-button-icon">
                                            <span class="contact-button-icon-inner"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M100,44.896V55.104H94.82449A27.66327,27.66327,0,0,0,68.22692,81.70112v5.104H58.01937v-5.104A37.41244,37.41244,0,0,1,69.95209,55.104H.08V44.896H69.95209A37.41244,37.41244,0,0,1,58.01937,18.29888v-5.104H68.22692v5.104A27.67577,27.67577,0,0,0,94.89644,44.896Z"></path></svg></span>
                                        </span>
                                        <span>Be our next client</span>
                                    </a>
                                </div>
                            </div>
                        </div>
        
                    </div>
                </div>
            </div>
        </secrion>
    </div>

`;
// 
    // Block 1 – Real Estate Development
// Planning and development of residential and commercial properties with a focus on long-term value.

// Block 2 – Electromechanical Projects
// Professional execution of electrical and mechanical systems ensuring safety and efficiency.

// Block 3 – Architectural & Engineering Design
// Design solutions that balance functionality, aesthetics, and technical performance.



// Engineering Systems & Infrastructure --> mep , infrastructure
// Construction & Execution --> Construction , Finishing & Decoration
// Development & Investment --> Real Estate Investmen
// Operation, Maintenance & Restoration --> Maintenance & Restoration

//  align-content-center align-items-center
    // scroll to layout_body 
    const layoutHeight= document.querySelector('.about-layout');
    const headerBtn= document.querySelector('.header-btn');

    headerBtn.addEventListener('click', ()=> {
        scrollTo(0,layoutHeight.scrollHeight);
    });

    // about-parteners swiper
    const swiper = new Swiper('.about-parteners .mySwiper', {
        slidesPerView: 4,
        spaceBetween: 20,
        speed: 1000,
        // centeredSlides: true,
        loop: true,
        // watchSlidesProgress: true,
        autoplay: {
            delay: 10,
            // disableOnInteraction: false,
            waitForTransition: true
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        effect: 'slide',
        grabCursor: true,
        freeMode: true,
    });

    // calling dynamic content of about page
    handleAboutLogic();

    // calling animation
    animateAboutPage();

}

// <div class="col-12">
//     <div class="about-content">
//         <img class="img-fluid" src="Aseets/about/about-img3.webp" alt="" loading="lazy">
//     </div>
