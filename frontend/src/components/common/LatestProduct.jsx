import React from 'react'
import eight from "../../assets/images/mens/eight.jpg"
import { Link } from 'react-router-dom'


const LatestProduct = () => {
  return (
    <>
         <section className="section-2 py-5">
          <div className="container">
            <h2>New Arrival</h2>
            <div className="row">
              <div className="col-md-2 col-6">
                <div className="product card border-0">
                  <div className="card-img">
                    <Link to="/product">
                     <img src={eight} alt="eight" className="w-100"  />
                    </Link>
                  </div>
                  <div className="card-body pt-3">
                    <Link to="/product">Red Check Shirt For Men this</Link>
                    <div className="price">$50 <span className="text-decoration-line-through">$80</span></div>
                  </div>
                </div>
              </div>

              <div className="col-md-2 col-6">
                <div className="product card border-0">
                  <div className="card-img">
                     <img src={eight} alt="eight" className="w-100"  />
                  </div>
                  <div className="card-body pt-3">
                    <a href="">Red Check Shirt For Men</a>
                    <div className="price">$50 <span className="text-decoration-line-through">$80</span></div>
                  </div>
                </div>
              </div>


              <div className="col-md-2 col-6">
                <div className="product card border-0">
                  <div className="card-img">
                     <img src={eight} alt="eight" className="w-100"  />
                  </div>
                  <div className="card-body pt-3">
                    <a href="">Red Check Shirt For Men</a>
                    <div className="price">$50 <span className="text-decoration-line-through">$80</span></div>
                  </div>
                </div>
              </div>


              <div className="col-md-2 col-6">
                <div className="product card border-0">
                  <div className="card-img">
                     <img src={eight} alt="eight" className="w-100"  />
                  </div>
                  <div className="card-body pt-3">
                    <a href="">Red Check Shirt For Men</a>
                    <div className="price">$50 <span className="text-decoration-line-through">$80</span></div>
                  </div>
                </div>
              </div>

              <div className="col-md-2 col-6">
                <div className="product card border-0">
                  <div className="card-img">
                     <img src={eight} alt="eight" className="w-100"  />
                  </div>
                  <div className="card-body pt-3">
                    <a href="">Red Check Shirt For Men</a>
                    <div className="price">$50 <span className="text-decoration-line-through">$80</span></div>
                  </div>
                </div>
              </div>

              <div className="col-md-2 col-6">
                <div className="product card border-0">
                  <div className="card-img">
                     <img src={eight} alt="eight" className="w-100"  />
                  </div>
                  <div className="card-body pt-3">
                    <a href="">Red Check Shirt For Men</a>
                    <div className="price">$50 <span className="text-decoration-line-through">$80</span></div>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
        </section>
       
    </>
  )
}

export default LatestProduct
