import '../assets/style/About.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function About () {
    return (

<>

<section className='about-hero-sec py-5'>
    <div className='container'>
    <div className='row align-items-center g-5'>
                    
    <div className='col-12 col-lg-6' data-aos="fade-right">
        <span className='about-badge'>Our Identity</span>
        <h2 className='about-main-title mb-4'>Pioneering Next-Gen Sustainable AgriTech Solutions</h2>
        <p className='about-desc-text mb-3'>
            At Agro Pulse, we bridge ancient organic cultivation wisdom with modern biometric farming parameters. Founded in 2026, our core mission is empowering local and global farmers by dispatching extreme premium category hybrid seeds and high-efficiency organic mineral bio-fertilizers.
        </p>
        <p className='about-desc-text mb-4'>
            We believe that the future of farming lies in technical predictability and soil health preservation. Every seed inside our vault undergoes rigorous quality matrix certification protocols.
        </p>
        <div className='row g-3 '>
            <div className='col-6'>
                <h4 className='stat-num mb-1'>99%</h4>
                <span className='stat-label'>Sprout Success Rate</span>
            </div>
            <div className='col-6'>
                <h4 className='stat-num mb-1'>15K+</h4>
                <span className='stat-label'>Happy Agronomists</span>
            </div>
        </div>
        </div>

        <div className='col-12 col-lg-6' data-aos="fade-left">
            <div className='about-visual-matrix text-center'>
            <div className='row g-3'>
            <div className='col-6'>
                <div className='grid-badge-box mb-3'>
                    <i className="bi bi-tree-fill"></i>
                        <h6 className='mt-2 stat-title'>100% Organic</h6>
                </div>
            </div>
            <div className='col-6'>
                <div className='grid-badge-box mb-3'>
                    <i className="bi bi-shield-check"></i>
                        <h6 className='mt-2 stat-title'>Certified Bio</h6>
                </div>
            </div>
            <div className='col-6'>
                <div className='grid-badge-box'>
                    <i className="bi bi-lightning-charge-fill"></i>
                    <h6 className='mt-2 stat-title'>Fast Sprout</h6>
                </div>
            </div>
            <div className='col-6'>
                <div className='grid-badge-box'>
                    <i className="bi bi-droplet-half"></i>
                    <h6 className='mt-2 stat-title'>Eco Irrigation</h6>
                </div>
            </div>
            </div>
        </div>
    </div>

        </div>
    </div>
    </section>

        <section className='contact-sec py-5' id='cont'>
            <div className='container'>
                <div className='row justify-content-center'>
                    <div className='col-12 col-md-10 col-lg-8' data-aos="fade-up">
                        
                        <div className='contact-card'>
                            <div className='text-center mb-5'>
                                <span className='about-badge '>Support Desk</span>
                                <h3 className='contact-title'>Get In Touch With Agro Experts</h3>
                            </div>

                            <form className='form-contact'>
                                <div className='row g-3'>
                                    
                                    <div className='col-12 mb-2'>
                                        <label className='form-label auth-label'>Your Name</label>
                                        <input type="text" className='form-control auth-input' placeholder="Enter Name" required />
                                    </div>

                                    <div className='col-12 mb-2'>
                                        <label className='form-label auth-label'>Email ID</label>
                                        <input type="email" className='form-control auth-input' placeholder="Enter Mail-Id" required />
                                    </div>

                                    <div className='col-12 mb-4'>
                                        <label className='form-label auth-label'>Message</label>
                                        <textarea className='form-control auth-input' rows="4" placeholder="Your Message" required></textarea>
                                    </div>

                                    <div className='col-12'>
                                        <button type="submit" className='btn btn-contact-submit'>
                                            Send Message
                                        </button>
                                    </div>

                                </div>
                            </form>
                        </div>

                    </div>
                </div>
            </div>
        </section>

</>

    )
}
export default About;