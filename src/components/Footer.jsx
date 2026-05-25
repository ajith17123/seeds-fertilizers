import '../assets/style/Footer.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Footer () {
    return (

<>

<footer className='footer-sec py-5'>
    <div className='container-fluid'>
        <div className='row g-4'>

        <div className='col-12 col-md-4'>
        <div className='footer-brand-box'>
        <h4 className='footer-logo mb-3'>Agro Pulse</h4>
        <p className='footer-about-text'>
            Empowering global farmers with high-yield hybrid seeds, eco-friendly organic bio-fertilizers, and smart digital crop cultivation guidelines templates.
        </p>
        <div className='social-icons-row d-flex gap-3 mt-3 justify-content-center'>
            <a href="#facebook" className='social-link-icon'><i className="bi bi-facebook"></i></a>
            <a href="#instagram" className='social-link-icon'><i className="bi bi-instagram"></i></a>
            <a href="#twitter" className='social-link-icon'><i className="bi bi-twitter-x"></i></a>
        </div>
        </div>
    </div>

    <div className='col-6 col-md-2'>
        <h6 className='footer-head mb-3'>Explore Vault</h6>
    <ul className='footer-links-list'>
        <li><Link to="/">Home Gateway</Link></li>
        <li><Link to="/product">Products Menu</Link></li>
        <li><Link to="/about">Who We Are</Link></li>
        <li><NavHashLink to="/about#cont">Support Desk</NavHashLink></li>
    </ul>
    </div>

    <div className='col-6 col-md-2'>
        <h6 className='footer-head mb-3'>Customer Care</h6>
    <ul className='footer-links-list'>
        <li><Link to="/">Track Order</Link></li>
        <li><Link to="/">Shopping Cart</Link></li>
        <li><Link to="/">Privacy Ledger</Link></li>
        <li><Link to="/">Terms Matrix</Link></li>
    </ul>
    </div>

    <div className='col-12 col-md-3 justify-content-center'>
        <h6 className='footer-head mb-3'>Agro Pulse</h6>
        <p className='footer-about-text mb-3'>Subscribe to get monthly soil reports, discount coupons, and crop update tickers.</p>
    <div className='footer-subscribe-box d-flex'>
        <input type="email" className='form-control footer-input' placeholder="Your Email..." />
        <button className='btn btn-foot-submit'>
            <i className="bi bi-envelope-check-fill"></i>
        </button>
    </div>
    </div>

    </div>

    <hr className='footer-divider' />

    <div className='row align-items-center'>
    <div className='col-12 text-center justify-content-center'>
        <span className='copyright-text text-center'>&copy; 2026 Agro Pulse. All Rights Reserved.</span>
    </div>
    </div>

</div>

</footer>

</>

    )
}
export default Footer;