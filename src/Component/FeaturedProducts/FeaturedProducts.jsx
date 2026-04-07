import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { CartContext } from "../../Context/CartContext";
import toast from "react-hot-toast";

export default function FeaturedProducts() {
  function getProducts() {
    return axios.get(`https://ecommerce.routemisr.com/api/v1/products`);
  }

  let { addToCart } = useContext(CartContext);

  async function postToCart(id) {
    let { data } = await addToCart(id);
    if (data.status === "success") {
      toast.success(data.message, { duration: 2000 });
    }
  }

  let { data, isLoading, isError, isFetching } = useQuery({
    queryKey: ["featuredProducts"],
    queryFn: getProducts,
    // cacheTime: 3000,
    // refetchMount: false,
    // refetchOnWindowFocus: false,
    // staletime: 5000,
    // refetchInterval: 1000,
    // refetchOnReconnect: false,
  });

  // console.log(data?.data.data);

  return (
    <>
      {isLoading ? (
        <div className="row justify-content-center align-items-center ">
          <button type="button" className="btn text-light vh-100">
            <i className="fa-solid fa-spinner fa-spin font-lg text-dark"></i>
          </button>
        </div>
      ) : (
        <div className="row">
          {data?.data.data.map((product) => (
            <div key={product.id} className="col-lg-2">
              <div className="product mt-5">
                <Link to={`/productdetails/${product.id}`}>
                  <img
                    src={product.imageCover}
                    className="w-100"
                    alt={product.title}
                  />
                  <span className="font-sm">{product.category.name}</span>
                  <h3 className="h5">
                    {product.title.split(" ").splice(0, 2).join(" ")}
                  </h3>
                  <div className="d-flex py-3 justify-content-between align-items-center">
                    <span className="font-sm">{product.price} EGP</span>
                    <span className="font-sm">
                      <i className="fas fa-star rating-color"></i>
                      {product.ratingsAverage}
                    </span>
                  </div>
                </Link>
                <button
                  onClick={() => postToCart(product.id)}
                  className="btn btn-success w-100 btn-sm add-btn"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
