import '../assets/style/Login.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Login () {
    return (

<>

<section className='login-sec py-5'>
  <div className='container'>
    <div className='row justify-content-center'>
          <div className='col-12 col-md-8 col-lg-5' data-aos="zoom-in">

        <div className='auth-card rounded-4'>
            
          <div className='text-center mb-4'>
             <h3 className='auth-title'>Agro Pulse</h3>
             <p className='auth-sub-title'>Access your precision agriculture gateway</p>
          </div>

          <form className='form-login'>

            <div className='mb-3'>
            <label className='form-label auth-label'>Email Address</label>
            <input type="email" className='form-control auth-input' placeholder="Enter Your Mail-Id" required />
            </div>

           <div className='mb-2'>
           <label className='form-label auth-label'>Password</label>
           <input type="password" className='form-control auth-input' placeholder="********" required />
           </div>

           <div className='text-end mb-4'>
            <Link to="/forgot-password" className='forgot-trigger'>Forgot Password?</Link>
            </div>

            <button type="submit" className='btn btn-auth-submit'>
            Secure Login
            </button>

            <div className='divider-row d-flex align-items-center mb-4'>
                <span className='divider-line flex-grow-1'></span>
                <span className='divider-text mx-3 text-uppercase small text-muted'>Or Login Using</span>
                <span className='divider-line flex-grow-1'></span>
            </div>

            <div className='row g-3 mb-4'>
               <div className='col-6'>
                   <button className='btn btn-social'>
                    <i className="bi bi-google"></i>Google</button>
               </div>
               <div className='col-6'>
                   <button className='btn btn-social'>
                    <i className="bi bi-facebook"></i>Facebook</button>
               </div>
            </div>

            <div className='text-center mt-2'>
                <span className='copyright-text'>New User? </span>
                <Link to="/signup" className='signup-trigger'>Create an Account</Link>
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
export default Login;