import '../assets/style/Nav.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Nav () {
    return (

<>

<section className='nav-sec'>
   <nav className="navbar navbar-expand-lg">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">Agro Pulse</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <Link className="nav-link" to="/">Home<i className="bi bi-house"></i></Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/product">Menu</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">About Us</Link>
        </li>
        <li className="nav-item">
          <NavHashLink className="nav-link" to="/about#cont">Get In Touch<i className="bi bi-telephone"></i></NavHashLink>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/login">Login<i className="bi bi-person"></i></Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/">Cart<i className="bi bi-basket2"></i></Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/">Track Order<i className="bi bi-minecart-loaded"></i></Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
</section>

<section className='nav-sec2'>
  <nav className="navbar2 navbar-expand-lg">
  <div className="container-fluid">
    <div className="nav-list2" >
      <ul className="navbar-nav2 mx-auto">
        <li className="nav-item2">
          <Link className="nav-link2" to="/product">Veg Seeds</Link>
        </li>
        <li className="nav-item2">
          <Link className="nav-link2" to="/product">Fruits Seeds</Link>
        </li>
        <li className="nav-item2">
          <Link className="nav-link2" to="/product">Grow Bags</Link>
        </li>
        <li className="nav-item2">
          <Link className="nav-link2" to="/product">Fertilizers</Link>
        </li>
        <li className="nav-item2">
          <Link className="nav-link2" to="/product">Tools</Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
</section>

</>

    )
}
export default Nav;