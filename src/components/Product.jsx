import '../assets/style/Product.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import p1 from '../assets/images/p1.jpg';
import p2 from '../assets/images/p2.jpg';
import p3 from '../assets/images/p3.jpg';
import p4 from '../assets/images/p4.jpg';
import p5 from '../assets/images/p5.jpg';
import p6 from '../assets/images/p6.jpg';
import p7 from '../assets/images/p7.jpg';
import p8 from '../assets/images/p8.jpg';
import p9 from '../assets/images/p9.jpg';
import p10 from '../assets/images/p10.jpg';
import p11 from '../assets/images/p11.jpg';
import p12 from '../assets/images/p12.jpg';

function Product () {

const proddata = [

{id: 1, name: "Tomato F1 Hybrid Seeds", img: p1, offer: "Best Seller", oldprice: "99", newprice: "69"},
{id: 2, name: "Okra or Lady's Finger Seeds", img: p2, offer: "Best Seller", oldprice: "99", newprice: "65"},
{id: 3, name: "Cucumber Hybrid Seeds", img: p3, offer: "fast Selling", oldprice: "99", newprice: "69"},
{id: 4, name: "Corrainder Seeds", img: p4, offer: "23% off", oldprice: "99", newprice: "59"},
{id: 5, name: "Capsicum Bellpepper Mixed Seeds", img: p5, offer: "Limited Stock", oldprice: "179", newprice: "120"},
{id: 6, name: "Marigold Orange Flower Seeds", img: p6, offer: "12% Off", oldprice: "99", newprice: "65"},
{id: 7, name: "Zinnia Mix Color Flower Seeds", img: p7, offer: "Only 2 Available", oldprice: "110", newprice: "76"},
{id: 8, name: "Cauliflower Seeds", img: p8, offer: "Limited Stock", oldprice: "149", newprice: "97"},
{id: 9, name: "Organic Bag 24*9", img: p9, offer: "32% off", oldprice: "798", newprice: "430"},
{id: 10, name: "Organic Bag 24*24", img: p10, offer: "Selling Fast", oldprice: "798", newprice: "599"},
{id: 11, name: "Organic Bag 12*15", img: p11, offer: "Limited Stock", oldprice: "1245", newprice: "649"},
{id: 12, name: "Bone Meal Fertilizer", img: p12, offer: "Fast Sale", oldprice: "999", newprice: "499"},


]

    return (

<>

<section className='prod-sec py-5'>
   <div className='container'>
    <h2 className='sec-title'>Our Products</h2>
       <div className='row g-4'>
          
   {proddata.map((item) => (
    <div className='col-12 col-md-4' key={item.id} data-aos="fade-up">
        <div className='card prod-card h-100'>
           
           <div className='offer-sec'>
             <p className='offer-badge'>{item.offer}</p>
           </div>

           <div className='card-img'>
             <img src={item.img} alt={item.name} className='img-fluid prod-img' />
           </div>

           <div className='card-body'>
              <h5 className='card-title'>{item.name}</h5>
              <div className='price-box'>
                <p className='old-price'><i className="bi bi-currency-rupee"></i>{item.oldprice}</p>
                <p className='new-price'><i className="bi bi-currency-rupee"></i>{item.newprice}</p>
              </div>
           </div>
 
         <button className='btn-prod'>Add To Cart<i className="bi bi-cart2"></i></button>

        </div>
    </div>
   ))}

       </div>
   </div>
</section>

</>

    )
}
export default Product;