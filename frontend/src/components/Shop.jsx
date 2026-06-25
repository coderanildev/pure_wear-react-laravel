import React from 'react'
import Layout from "./common/Layout";
import eight from "../assets/images/mens/eight.jpg"

const Shop = () => {
  return (
    <Layout>
       <div className="container">
          <nav aria-label="breadcrumb" className='py-4'>
              <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">Shop</li>
              </ol>
            </nav>
            <div className="row">
              <div className="col-md-3">
                <div className="card shadow border-0 mb-3">
                  <div className="card-body p-4">
                    <h3>Categoried</h3>
                    <ul>
                      <li className='mb-2'>
                        <input type='checkbox' />
                        <label htmlFor="" className='ps-2'>Kids</label>
                      </li>

                       <li className='mb-2'>
                        <input type='checkbox' />
                        <label htmlFor="" className='ps-2'>Men</label>
                      </li>

                       <li className='mb-2'>
                        <input type='checkbox' />
                        <label htmlFor="" className='ps-2'>Womens</label>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="card shadow border-0 mb-3">
                  <div className="card-body p-4">
                    <h3>Brand</h3>
                    <ul>
                      <li className='mb-2'>
                        <input type='checkbox' />
                        <label htmlFor="" className='ps-2'>Pump</label>
                      </li>

                       <li className='mb-2'>
                        <input type='checkbox' />
                        <label htmlFor="" className='ps-2'>Killer</label>
                      </li>

                       <li className='mb-2'>
                        <input type='checkbox' />
                        <label htmlFor="" className='ps-2'>Lives</label>
                      </li>
                      <li className='mb-2'>
                        <input type='checkbox' />
                        <label htmlFor="" className='ps-2'>Flying Machine</label>
                      </li>
                    </ul>
                  </div>
                  
                </div>
              </div>
              <div className="col-md-9">
                <div className="row pb-4">
                  <div className="col-md-3 col-6">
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

                  <div className="col-md-3 col-6">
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

                <div className="col-md-3 col-6">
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

                <div className="col-md-3 col-6">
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

                <div className="col-md-3 col-6">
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
                <div className="col-md-3 col-6">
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
                <div className="col-md-3 col-6">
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
            </div>
       </div>
    </Layout>
  )
}

export default Shop
