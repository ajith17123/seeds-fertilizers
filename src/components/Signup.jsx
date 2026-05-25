import '../assets/style/Signup.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Signup () {
    return (

<>

       <section className='signup-sec py-5'>
            <div className='container'>
                <div className='row justify-content-center'>
                    <div className='col-12 col-md-8 col-lg-6' data-aos="zoom-in">
                        
                        <div className='auth-card rounded-4'>
                            
                            <div className='text-center mb-4'>
                                <h3 className='auth-title'>Agro Pulse</h3>
                                <p className='auth-sub-title'>Create your account to join the Agro</p>
                            </div>

                            <form className='form-signup'>

                                <div className='mb-3'>
                                    <label className='form-label auth-label'>Full Name</label>
                                    <input type="text" className='form-control auth-input' placeholder="Enter Your Name" required />
                                </div>

                                <div className='mb-3'>
                                    <label className='form-label auth-label'>Email Address</label>
                                    <input type="email" className='form-control auth-input' placeholder="Enter Your Mail-Id" required />
                                </div>

                                <div className='mb-3'>
                                    <label className='form-label auth-label'>Password</label>
                                    <input type="password" className='form-control auth-input' placeholder="Create Password" required />
                                </div>

                                <div className='mb-4'>
                                    <label className='form-label auth-label'>Confirm Password</label>
                                    <input type="password" className='form-control auth-input' placeholder="Re-type Password" required />
                                </div>

                                <div className='mb-4 form-check d-flex align-items-center'>
                                    <input type="checkbox" className='form-check-input auth-checkbox' required />
                                    <label className='form-check-label check-label-text' >
                                        I agree to the internal Terms & Privacy
                                    </label>
                                </div>

                                <button type="submit" className='btn btn-auth-submit'>
                                    Register Account
                                </button>

                                <div className='divider-row d-flex align-items-center mb-4'>
                                    <span className='divider-line flex-grow-1'></span>
                                    <span className='divider-text'>Or Register Using</span>
                                    <span className='divider-line flex-grow-1'></span>
                                </div>

                                <div className='row g-3 mb-4'>
                                    <div className='col-6'>
                                        <button type="button" className='btn btn-social'>
                                            <i className="bi bi-google"></i>Google
                                        </button>
                                    </div>
                                    <div className='col-6'>
                                        <button type="button" className='btn btn-social'>
                                            <i className="bi bi-facebook"></i>Facebook
                                        </button>
                                    </div>
                                </div>

                                <div className='text-center mt-2'>
                                    <span className='copyright-text'>Already Have an Account? </span>
                                    <Link to="/login" className='login-trigger'>Login Here</Link>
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
export default Signup;