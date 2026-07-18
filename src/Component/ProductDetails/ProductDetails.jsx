import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Slider from "react-slick";

export default function ProductDetails() {
  const [details, setDetails] = useState({});
  const [loading, setLoading] = useState(true);
  let { id } = useParams();
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  async function getProductDetails(id) {
    let { data } = await axios.get(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`,
    );

    setDetails(data.data);
    setLoading(false);
  }

  useEffect(() => {
    getProductDetails(id);
  }, [id]);

  return (
    <>
      {loading ? (
        <div className="row justify-content-center align-items-center vh-100">
          <button type="button" className="btn text-light ">
            <i className="fa-solid fa-spinner fa-spin font-lg text-dark"></i>
          </button>
        </div>
      ) : (
        <div className="row align-items-center mt-5">
          <div className="col-md-4">
            {/* <img src={details.imageCover} className="w-100" alt="" /> */}
            <Slider {...settings}>
              {details.images.map((image, index) => (
                <img
                  src={image}
                  className="w-100"
                  key={index}
                  alt="details.title"
                />
              ))}
            </Slider>
          </div>
          <div className="col-md-8">
            <h3 className="h5">{details.title}</h3>
            <p className="py-3">{details.description}</p>
            <span className="font-sm">{details.category.name}</span>
            <div className="d-flex py-3 justify-content-between align-items-center">
              <span className="font-sm">{details.price} EGP</span>
              <span className="font-sm">
                <i className="fas fa-star rating-color"></i>
                {details.ratingsAverage}
              </span>
            </div>
            <button className="btn btn-success w-100 btn-sm">
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </>
  );
}
