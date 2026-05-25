import '../assets/style/Home.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import h1 from '../assets/images/h1.jpg';
import h2 from '../assets/images/h2.jpg';
import h3 from '../assets/images/h3.jpg';
import v1 from '../assets/videos/v1.mp4';
import v2 from '../assets/videos/v2.mp4';
import v3 from '../assets/videos/v3.mp4';
import v4 from '../assets/videos/v4.mp4';

function Home () {
    return (

<>

{/* {herosection} */}

<section className='hero-sec'>
  <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={h1} className="d-block hero-img w-100" alt="seed" />
    </div>
    <div className="carousel-item">
      <img src={h2} className="d-block hero-img w-100" alt="seed" />
    </div>
    <div className="carousel-item">
      <img src={h3} className="d-block hero-img w-100" alt="seed" />
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
</section>

{/* {productsection} */}

<section className='prod-sec py-5'>
  <div className='container'>
    <h2 className='sec-title1'>Category</h2>
      <div className='row g-4'>
         
    <div className='col-12 col-md-3' data-aos="fade-up" data-aos-delay="100">
        <div className='card product-card h-100'>
           <div className='vid-prod'>
              <video src={v1} className='img-fluid vid-card' autoPlay muted loop></video>
           </div>
        </div>
    </div>

    <div className='col-12 col-md-3' data-aos="fade-up" data-aos-delay="200">
        <div className='card product-card h-100'>
           <div className='vid-prod'>
              <video src={v2} className='img-fluid vid-card' autoPlay muted loop></video>
           </div>
        </div>
    </div>

    <div className='col-12 col-md-3' data-aos="fade-up" data-aos-delay="300">
        <div className='card product-card h-100'>
           <div className='vid-prod'>
              <video src={v3} className='img-fluid vid-card' autoPlay muted loop></video>
           </div>
        </div>
    </div>

    <div className='col-12 col-md-3' data-aos="fade-up" data-aos-delay="400">
        <div className='card product-card h-100'>
           <div className='vid-prod'>
              <video src={v4} className='img-fluid vid-card' autoPlay muted loop></video>
           </div>
        </div>
    </div>

      </div>
  </div>
</section>

{/* {aboutsection} */}

<section className='about-sec py-5'>
  <div className='container'>
       <h2 className='sec-title1'>Who We Are</h2>
       <div className='row align-items-center'>
        <div className='col-12 text-center' data-aos="zoom-in">
            <div className='about-content'>
               <p className='about-para'>
                At Agro Pulse, we bridge the gap between traditional agricultural wisdom and next-generation farming technology. Established with a vision to revolutionize sustainable cultivation, we empower farmers and urban agronomists across India by delivering premium hybrid seeds, certified organic bio-fertilizers, and high-efficiency hydroponics gear.
                Our mission is to foster ecological balance while maximizing crop productivity through strict biometric quality standards. We aren't just selling farming supplies; we are cultivating a greener, more self-reliant tomorrow.
               </p>
            </div>
       </div>
       <button className='abt-btn'>
        <Link className='about-btn' to="/about">Read More</Link>
       </button>
       </div>
  </div>
</section>

{/* {testimonialsection} */}

<section className='testi-sec py-5'>
  <div className='container' data-aos="fade-up">
    
    <h2 className='sec-title1 text-center mb-5'>What Our Agronomists Say</h2>
    
    <div id="textTestimonialCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="4500">
      
      <div className="carousel-indicators custom-txt-indicators">
        <button type="button" data-bs-target="#textTestimonialCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
        <button type="button" data-bs-target="#textTestimonialCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
        <button type="button" data-bs-target="#textTestimonialCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
      </div>

      <div className="carousel-inner pb-5">
 
        <div className="carousel-item active">
          <div className="row justify-content-center">
            <div className="col-12 col-md-10 col-lg-8 text-center">
              <div className="text-testi-card p-4 p-md-5 rounded-4">
                <div className="text-quote-mark mb-3">
                  <i className="bi bi-quote"></i>
                </div>
                <p className="text-testi-review mb-4">
                  "Agro Pulse hybrid seeds completely transformed our cultivation metrics. The Tomato F1 harvest gave us an exceptional 99% germination output cycle. Predictable, pure organic excellence!"
                </p>
                <div className="text-rating-stars mb-3">
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                </div>
                <h5 className="client-name mb-1">Rajesh Kumar</h5>
                <span className="client-subtitle">Commercial Cultivator, Punjab</span>
              </div>
            </div>
          </div>
        </div>

        <div className="carousel-item">
          <div className="row justify-content-center">
            <div className="col-12 col-md-10 col-lg-8 text-center">
              <div className="text-testi-card p-4 p-md-5 rounded-4">
                <div className="text-quote-mark mb-3">
                  <i className="bi bi-quote"></i>
                </div>
                <p className="text-testi-review mb-4">
                  "The bio-fertilizer formulations and hydroponics kit setups provided unmatched predictability. Our leafy greens sprout faster and look extremely vibrant. Highly recommend their smart tech solutions."
                </p>
                <div className="text-rating-stars mb-3">
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                </div>
                <h5 className="client-name mb-1">Dr. Ananya Rao</h5>
                <span className="client-subtitle">Urban Hydroponics Specialist, Bangalore</span>
              </div>
            </div>
          </div>
        </div>

        <div className="carousel-item">
          <div className="row justify-content-center">
            <div className="col-12 col-md-10 col-lg-8 text-center">
              <div className="text-testi-card p-4 p-md-5 rounded-4">
                <div className="text-quote-mark mb-3">
                  <i className="bi bi-quote"></i>
                </div>
                <p className="text-testi-review mb-4">
                  "Their coco peat boards and expanded clay ball stocks are top-tier. Customer support experts guide you step-by-step through any dynamic parameter issues. True partners in modern green tech."
                </p>
                <div className="text-rating-stars mb-3">
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-half"></i>
                </div>
                <h5 className="client-name mb-1">Manoj Swamy</h5>
                <span className="client-subtitle">Organic Greenhouse Operator, Ooty</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      <button className="carousel-control-prev text-carousel-btn" type="button" data-bs-target="#textTestimonialCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next text-carousel-btn" type="button" data-bs-target="#textTestimonialCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>

    </div>

  </div>
</section>

{/* {statsection} */}

<section className='stat-sec py-5'>
    <div className='container'>
        <div className='row g-4 justify-content-center text-center'>
            
            <div className='col-6 col-md-3' data-aos='fade-up' data-aos-delay='100'>
                <div className='stat-card'>
                    <div className='stat-icon'>
                        <i className="bi bi-globe-asia-australia"></i>
                    </div>
                    <h2 className='stat-counter-number mb-1'>50K+</h2>
                    <p className='stat-counter-label'>Acres Cultivated</p>
                </div>
            </div>

            <div className='col-6 col-md-3' data-aos='fade-up' data-aos-delay='200'>
                <div className='stat-card'>
                    <div className='stat-icon'>
                        <i className="bi bi-moisture"></i>
                    </div>
                    <h2 className='stat-counter-number mb-1'>200+</h2>
                    <p className='stat-counter-label'>Bio-Formulas</p>
                </div>
            </div>

            <div className='col-6 col-md-3' data-aos='fade-up' data-aos-delay='300'>
                <div className='stat-card'>
                    <div className='stat-icon'>
                        <i className="bi bi-people-fill"></i>
                    </div>
                    <h2 className='stat-counter-number mb-1'>98%</h2>
                    <p className='stat-counter-label'>Client Retention</p>
                </div>
            </div>

            <div className='col-6 col-md-3' data-aos='fade-up' data-aos-delay='400'>
                <div className='stat-card'>
                    <div className='stat-icon'>
                        <i className="bi bi-patch-check-fill"></i>
                    </div>
                    <h2 className='stat-counter-number mb-1'>500+</h2>
                    <p className='stat-counter-label'>Agro-Experts</p>
                </div>
            </div>

        </div>
    </div>
</section>

</>

    )
}
export default Home;