import { displayHeader } from "../handlePges/handlePagesHeader.js";
import { animateServicesPage } from "../utils/pagesAnimation/animateServices.js";

// Picture18.png
export default function renderServicesPage(container) {
    container.innerHTML= `
    <div class="services-page">
    
        <!-- SERVICES-LAYOUT SECTION -->
        ${displayHeader('services-layout' , 'services-title' , 'what we do' , 'Our Services' , 'Aseets/Picture19.png' , 'services-body')};

        <!-- SERVICES-INTRTO SECTION -->       
        <section class="services-intro my-5">
            <div class="container">
                <div class="col-lg-12">
                    <p>
                        At El-Gamal Group, we pride ourselves on delivering a diverse portfolio of high-quality construction and engineering services designed to meet the evolving demands of modern infrastructure.
                    </p>
                    <p>
                        Our core offerings include general construction, roads and bridges, infrastructure development, canal lining, maintenance and restoration, as well as finishing and interior decoration. Each service is executed with precision, using innovative methods, top-grade materials, and industry-best practices.
                    </p>
                    <p>
                        Backed by a legacy of excellence and a team of seasoned professionals, we ensure that every project — whether large-scale or specialized — is delivered on time, within budget, and to the highest standards. Our commitment to integrity, efficiency, and sustainability drives our success across Egypt and the wider region.
                    </p>
                </div>
            </div>
        </section>

        <!-- DISPLAYING EACH-SERVICES SECTION -->       
        <section class="services-cards-sec" id="services-cards">
            <div class="container">
                <div class="row">

                    <div class="col-lg-6 my-3">
                        <div class="service-content left-service">
                            <div class="service-img">
                                <img class="img-fluid" src="Aseets/services/service-7.webp" alt="CONSTRUCTION">
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-6 my-3">
                        <div class="service-content right-service d-flex w-100 h-100 align-items-center">
                            <div class="service-card">
                                <h3>Construction</h3>
                                <p class="service-desc">
                                    Turning project concepts into fully realized structures through organized execution, technical expertise, and strict adherence to quality and timelines.
                                </p>
                                <ul class="service-list">
                                    <li class="service-note">
                                        <i class="fa-solid fa-helmet-safety"></i>
                                        <span> Structural construction and civil works execution<>/span<
                                    /li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-building"></i>
                                        <span> Residential and commercial project development<>/span<
                                    /li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-people-group"></i>
                                        <span> On-site project management and supervision<>/span<
                                    /li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-ruler-combined"></i>
                                        <span> Compliance with engineering standards and specifications<>/span<
                                    /li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-calendar-check"></i>
                                        <span> Timely delivery with quality assurance<>/span<
                                    /li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-6 my-3">
                        <div class="service-content left-service d-flex w-100 h-100 align-items-center">
                            <div class="service-card">
                                <h3>Infrastructure</h3>
                                <p class="service-desc">
                                    Providing the essential systems that support modern developments, ensuring efficiency, connectivity, and long-term operational reliability.
                                </p>
                                <ul class="service-list">
                                    <li class="service-note">
                                        <i class="fa-solid fa-road"></i>
                                        <span>Roadworks and site development</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-water"></i>
                                        <span>Water supply and drainage systems</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-network-wired"></i>
                                        <span>Utility networks and connections</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-industry"></i>
                                        <span>Integrated infrastructure solutions</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-leaf"></i>
                                        <span>Sustainable and efficient planning</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-6 my-3">
                        <div class="service-content right-service">
                            <div class="service-img img-1">
                                <img class="img-fluid" src="Aseets/Picture3.png" alt="Infrastructure pic">
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-6 my-3">
                        <div class="service-content left-service">
                            <div class="service-img">
                                <img class="img-fluid" src="Aseets/width_2400.png" alt="Infrastructure pic">
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-6 my-3">
                        <div class="service-content right-service d-flex w-100 h-100 align-items-center">
                            <div class="service-card">
                                <h3>MEP Design & Build</h3>
                                <p class="service-desc">
                                    Integrating mechanical, electrical, and plumbing systems into a cohesive solution that supports performance, safety, and operational efficiency.
                                </p>
                                <ul class="service-list fa-ul">
                                    <li class="service-note">
                                        <i class="fa-solid fa-fan"></i>
                                        <span>HVAC systems design and installation</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-bolt"></i>
                                        <span>Electrical systems and power distribution</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-faucet-drip"></i>
                                        <span>Plumbing and water systems</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-diagram-project"></i>
                                        <span>Integrated MEP coordination</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-shield-halved"></i>
                                        <span>Safety and performance optimization</span>
                                    </li>
                                </ul>

                            </div>
                        </div>
                    </div>

                    <div class="col-lg-6 my-3">
                        <div class="service-content left-service d-flex w-100 h-100 align-items-center">
                            <div class="service-card">
                                <h3>Real Estate Investment</h3>
                                <p class="service-desc">
                                    Creating opportunities for sustainable growth by developing and managing real estate assets aligned with market demands.
                                </p>
                                <ul class="service-list fa-ul">
                                    <li class="service-note">
                                        <i class="fa-solid fa-chart-line"></i>
                                        <span>Investment planning and feasibility studies</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-city"></i>
                                        <span>Residential and commercial property development</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-hand-holding-dollar"></i>
                                        <span>Maximizing return on investment (ROI)</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-magnifying-glass-chart"></i>
                                        <span>Market analysis and opportunity assessment</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-building-columns"></i>
                                        <span>Strategic asset management</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-6 my-3">
                        <div class="service-content right-service">
                            <div class="service-img">
                                <img class="img-fluid" src="Aseets/services/service-11.webp" alt="Roads and bridges">
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-6 my-3">
                        <div class="service-content left-service">
                            <div class="service-img">
                                <img class="img-fluid" src="Aseets/services/service-13.webp" alt="Roads and bridges">
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-6 my-3">
                        <div class="service-content right-service d-flex w-100 h-100 align-items-center">
                            <div class="service-card">
                                <h3>Finishing & Decoration</h3>
                                <p class="service-desc">
                                    Enhancing interior and exterior spaces with carefully executed finishes that balance aesthetics, functionality, and attention to detail.
                                </p>
                                <ul class="service-list fa-ul">\
                                    <li class="service-note">
                                        <i class="fa-solid fa-paint-roller"></i>
                                        <span>Interior and exterior finishing works</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-couch"></i>
                                        <span>Modern and customized decoration solutions</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-layer-group"></i>
                                        <span>High-quality material selection and application</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-eye"></i>
                                        <span>Attention to detail and aesthetic standards</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-handshake"></i>
                                        <span>Client-oriented design and execution</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                

                    <div class="col-lg-6 my-3">
                        <div class="service-content left-service d-flex w-100 h-100 align-items-center">
                            <div class="service-card">
                                <h3>Maintenance & Restoration</h3>
                                <p class="service-desc">
                                    Preserving and enhancing existing assets through ongoing support, system upgrades, and efficient restoration solutions.
                                </p>
                                <ul class="service-list fa-ul">
                                    <li class="service-note">
                                        <i class="fa-solid fa-screwdriver-wrench"></i>
                                        <span>Preventive and corrective maintenance</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-arrows-rotate"></i>
                                        <span>System upgrades and rehabilitation</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-house-crack"></i>
                                        <span>Structural and finishing restoration</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-clock"></i>
                                        <span>Fast response and ongoing support</span>
                                    </li>
                                    <li class="service-note">
                                        <i class="fa-solid fa-chart-line"></i>
                                        <span>Extending asset lifecycle and performance</span>
                                    </li>
                                </ul>

                            </div>
                        </div>
                    </div>

                    <div class="col-lg-6 my-3">
                        <div class="service-content right-service">
                            <div class="service-img">
                                <img class="img-fluid" src="Aseets/Picture9.png" alt="Maintenance & Restoration pic">
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    </div>
    `;
    // scroll to layout_body 
    const layoutHeight= document.querySelector('.services-layout');
    const headerBtn= document.querySelector('.header-btn');

    headerBtn.addEventListener('click', ()=> {
        scrollTo(0,layoutHeight.scrollHeight);
    });
    animateServicesPage();
}