import React, { useState } from "react";
import Layout from "./common/Layout";
import { Link } from "react-router-dom";
import { Rating } from "react-simple-star-rating";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import ProductImgOne from "../assets/images/Mens/five.jpg";
import ProductImgTwo from "../assets/images/Mens/six.jpg";
import ProductImgThree from "../assets/images/Mens/seven.jpg";

const Product = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [rating, setRating] = useState(4);

  return (
    <Layout>
      <div className="container product-detail">
        <div className="row">
          <div className="col-md-12">
            <nav aria-label="breadcrumb" className="py-4">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                <li className="breadcrumb-item">
                  <Link to="/shop">Shop</Link>
                </li>
                <li className="breadcrumb-item active">Dummy Product Title</li>
              </ol>
            </nav>
          </div>
        </div>

        <div className="row">
          {/* Left Side Images */}
          <div className="col-md-5">
            <div className="row">
              {/* Thumbnail Slider */}
              <div className="col-2">
                <Swiper
                  onSwiper={setThumbsSwiper}
                  direction="vertical"
                  spaceBetween={10}
                  slidesPerView={3}
                  loop={true}
                  watchSlidesProgress={true}
                  modules={[FreeMode, Navigation, Thumbs]}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <img
                      src={ProductImgOne}
                      alt="Product 1"
                      className="w-100 thumb-img"
                    />
                  </SwiperSlide>

                  <SwiperSlide>
                    <img
                      src={ProductImgTwo}
                      alt="Product 2"
                      className="w-100 thumb-img"
                    />
                  </SwiperSlide>

                  <SwiperSlide>
                    <img
                      src={ProductImgThree}
                      alt="Product 3"
                      className="w-100 thumb-img"
                    />
                  </SwiperSlide>
                </Swiper>
              </div>

              {/* Main Slider */}
              <div className="col-10">
                <Swiper
                  spaceBetween={10}
                  navigation={true}
                  loop={true}
                  thumbs={{
                    swiper:
                      thumbsSwiper && !thumbsSwiper.destroyed
                        ? thumbsSwiper
                        : null,
                  }}
                  modules={[FreeMode, Navigation, Thumbs]}
                  className="mySwiper2"
                >
                  <SwiperSlide>
                    <img
                      src={ProductImgOne}
                      alt="Product 1"
                      className="w-100 main-img"
                    />
                  </SwiperSlide>

                  <SwiperSlide>
                    <img
                      src={ProductImgTwo}
                      alt="Product 2"
                      className="w-100 main-img"
                    />
                  </SwiperSlide>

                  <SwiperSlide>
                    <img
                      src={ProductImgThree}
                      alt="Product 3"
                      className="w-100 main-img"
                    />
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>

          {/* Right Side Product Details */}
          <div className="col-md-7">
            <h2>Dummy Product Title</h2>
            <Rating size={20} readonly initialValue={rating} />
            <span className="pt-1 ps-2">10 Review</span>
            <div className="price">
              $50 <span className="text-decoration-line-through">$80</span>
            </div>

            <div>
              This is a sample product description. <br />
              Click thumbnails on the left to change the main image.
            </div>
            <div className="pt-3">
              <strong>Select Size</strong>
              <div className="sizes pt-2">
                <button className="btn btn-size ms-1">S</button>
                <button className="btn btn-size ms-1">M</button>
                <button className="btn btn-size ms-1">L</button>
                <button className="btn btn-size ms-1">XL</button>
              </div>
            </div>

            <div className="add-to-cart mt-4">
               <button className="btn btn-primary text-uppercase">Add To Cart</button>
            </div>
            <hr />
            <div>
              <strong>SKU: </strong>
              DTXX2234
            </div>
          </div>
        </div>

        <div className="row mt-5 mb-5">
           <div className="col-md-12">
                 <Tabs
                    id="controlled-tab-example"
                    defaultActiveKey="profile"
                    className="mb-3"
                  >
                    <Tab eventKey="description" title="Description">
                      Tab content for Description
                    </Tab>
                    <Tab eventKey="profile" title="Review(10)">
                      Review Area
                    </Tab>
                   
                  </Tabs>
           </div>
        </div>

      </div>
    </Layout>
  );
};

export default Product;
