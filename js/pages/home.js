import { handleHomeLogic } from "../handlePges/handleHomeLogic.js";
import { handleProjectsLogic } from "../handlePges/handleProjectsLogic.js";
import { animateHomePage } from "../utils/pagesAnimation/animateHome.js";

export default function renderHomePage(container) {

    container.innerHTML= `
    <div class="home-page">
    
    <!-- SWIPER SECTION -->
    <section class="home-sec">
        <div class="home-container">
            <div id="particles-1"></div>
            
            <div class="swiper swiper-container main-slider">

                <div class="swiper-wrapper"></div>

                <!-- Pagination Numbers -->
                <div class="swiper-pagination"></div>

            </div>
        </div>  
    </section>  

    <!-- ABOUT SECTION -->
    <section id="about" class="about-sec py-5">
        <div class="first-about">
        <div class="container">
            <div class="row align-items-center">
            
                <!-- LEFT ABOUT -->
                <div class="col-12 col-lg-6">
                    <div class="left-about row flex-lg-column gx-4 gx-lg-0 pb-5 pb-lg-0">
                        <div class="left-about-img">
                            <img class="" src="Aseets/Picture18.png" alt="">
                        </div>
                    </div>
                </div>
                <!-- RIGHT ABOUT -->
                <div class="col-lg-6">
                    <div class="right-about">
                        <div class="about-title position-relative">
                            <h1 class="me-3">who we are</h1>
                            <h2>About Us</h2>
                        </div>
                        <p>
                            <b class="comp-name">El-Malek Group</b> transforms ideas into high-quality projects by delivering integrated contracting, finishing, and real estate solutions.
                        </p>
                        <p>
                           By adopting an integrated project delivery approach, El MALEK GROUP manages projects from planning to final handover, ensuring quality, accuracy, and commitment to timelines through experienced teams and dedicated MEP capabilities.
                        </p>
                        <div class="about-btn mt-4 mt-lg-4 mb-lg-4 d-flex">
                            <div class="explore-btn m-auto m-lg-0">
                                <a href="#about" class="custom-btn cta secondary"><span>Explore more</span></a>
                            </div>
                            <div class="profile-btn m-auto m-lg-0">
                                <a target="_blank" href="https://drive.google.com/file/d/1uBqABJTJljx2fuY7BRt-7IcJ8bRQnTnK/view?usp=drive_link" class="custom-btn cta secondary"><span>Visit profile</span></a>
                            </div>
                        </div>
                    </div>
                </div>
                </div>
            </div>
        </div>

    </section>

    <!-- SERVICE SECTION -->
    <section class="service-sec py-5" id="services">
        <div class="container">
            <!-- SERVICES TITLE -->
            <div class="service-title">
                <div class="col-12">
                    <h1 class="sec-preTitle me-3">What we do</h1>
                    <h2 class="sec-title mb-lg-5">Our Services</h2>
                </div>
            </div>

            <!-- SERVICES CONTENT -->
            <div class="service-content lazy-bg">
                <div class="d-flex flex-wrap h-100 p-0"></div>
            </div>
        </div>
    </section>

    <!-- PROJECTS SECTION -->
    <section class="projects-sec py-5" id="projects">
        <div class="container">

            <!-- PROJECTS TITLE -->
            <div class="projects-title">
                <div class="col-12">
                    <h1 class="sec-title me-3">Featured works</h1>
                    <h2 class="sec-preTitle mb-lg-5">Our latest Projects</h2>
                </div>
            </div>

            <!-- PROJECTS CONTENT -->
            <div class="projects-swiper-container"></div>

        </div>
    </section>
    </div
`
handleHomeLogic();
handleProjectsLogic();
animateHomePage();

};


