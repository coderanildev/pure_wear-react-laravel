import React from 'react';
import Layout from './common/Layout';
import { Link } from "react-router-dom";
import ProductImg from '../assets/images/Mens/six.jpg';

const Checkout = () => {
    return (
        <Layout>
            <div className="container py-5">

                {/* Breadcrumb */}
                <div className="row">
                    <div className="col-md-12">
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item">
                                    <Link to="/">Home</Link>
                                </li>
                                <li className="breadcrumb-item active">
                                    Checkout
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>

                <div className="row">

                    {/* Billing Details */}
                    <div className="col-md-7">
                        <h4 className="border-bottom pb-3 mb-4">
                            Billing Details
                        </h4>

                        <form>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Name"
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="Email"
                                    />
                                </div>

                                <div className="col-md-12 mb-3">
                                    <textarea
                                        className="form-control"
                                        rows="3"
                                        placeholder="Address"
                                    ></textarea>
                                </div>

                                <div className="col-md-6 mb-3">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="City"
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="State"
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Zip"
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Phone"
                                    />
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className="col-md-5">
                        <h4 className="border-bottom pb-3 mb-4">
                            Items
                        </h4>

                        <div className="d-flex border-bottom pb-3 mb-3">
                            <img
                                src={ProductImg}
                                alt=""
                                width="70"
                                height="70"
                                className="me-3"
                            />

                            <div>
                                <h6 className="mb-1">
                                    Yellow & White Dress Combination for Kids
                                </h6>
                                <span>$10</span>
                            </div>
                        </div>

                        <div className="d-flex justify-content-between border-bottom py-2">
                            <span>Subtotal</span>
                            <span>$10</span>
                        </div>

                        <div className="d-flex justify-content-between border-bottom py-2">
                            <span>Shipping</span>
                            <span>$3</span>
                        </div>

                        <div className="d-flex justify-content-between border-bottom py-2 fw-bold">
                            <span>Grand Total</span>
                            <span>$13</span>
                        </div>

                        {/* Payment Method */}
                        <div className="mt-5">
                            <h4 className="border-bottom pb-3 mb-4">
                                Payment Methods
                            </h4>

                            <div className="form-check mb-2">
                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="payment"
                                    id="stripe"
                                />
                                <label
                                    className="form-check-label"
                                    htmlFor="stripe"
                                >
                                    Stripe
                                </label>
                            </div>

                            <div className="form-check mb-4">
                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="payment"
                                    id="cod"
                                    defaultChecked
                                />
                                <label
                                    className="form-check-label"
                                    htmlFor="cod"
                                >
                                    Cash On Delivery
                                </label>
                            </div>

                            <button
                                className="btn btn-info text-white px-4"
                            >
                                Pay Now
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </Layout>
    );
};

export default Checkout;