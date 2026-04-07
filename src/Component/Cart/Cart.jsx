import React, { useContext, useEffect, useState } from "react";

import style from "./Cart.module.css";
import { CartContext } from "../../Context/CartContext";

export default function Cart() {
  let { getCartItems, deleteCartItems, UpdaterCartItems } =
    useContext(CartContext);

  const [cart, setcart] = useState(null);
  const [loading, setLoading] = useState(true);

  async function getItems() {
    let { data } = await getCartItems();
    // console.log(data);
    setcart(data);
    setLoading(false);
  }
  async function deleteItem(id) {
    setLoading(true);
    let { data } = await deleteCartItems(id);
    console.log(data);
    setcart(data);
    setLoading(false);
  }
  async function updateCart(id, count) {
    if (count < 1) {
      let { data } = await deleteCartItems(id);
      setcart(data);
    } else {
      let { data } = await UpdaterCartItems(id, count);
      setcart(data);
    }
  }

  useEffect(() => {
    getItems();
  }, []);

  return (
    <>
      {loading ? (
        <div className="row load">
          <button type="button" className="btn text-light">
            <i className="fa-solid fa-spinner fa-spin font-lg text-dark"></i>
          </button>
        </div>
      ) : (
        <>
          <div className="dark-light p-3 mt-5 rounded">
            <h2>Cart</h2>
            <p className="main-color">
              Number of Cart items: {cart.numOfCartItems}
            </p>
            <p className="main-color">
              Number of Cart items: {cart.data.totalCartPrice} EGP
            </p>
            {cart.data.products.map((product) => (
              <div
                key={product.product.id}
                className="row border-2 align-items-center p-2 m-0 border-bottom"
              >
                <div className="col-md-2">
                  <div className="img">
                    <img
                      src={product.product.imageCover}
                      className="w-100"
                      alt="product.product.title"
                    />
                  </div>
                </div>
                <div className="col-md-9">
                  <div className="item">
                    <h3 className="h5">
                      {product.product.title.split(" ").splice(0, 3).join(" ")}
                    </h3>
                    <p className="main-color fw-bold">
                      Price : {product.price} EGP
                    </p>
                    <button
                      onClick={() => deleteItem(product.product.id)}
                      className="btn"
                    >
                      <i className="fas fa-trash-can text-danger"></i>
                      remove
                    </button>
                  </div>
                </div>
                <div className="col-md-1">
                  <div className="count">
                    <button
                      onClick={() =>
                        updateCart(product.product.id, product.count + 1)
                      }
                      className="btn btn-sm borderr p-1"
                    >
                      +
                    </button>
                    <span className="mx-1">{product.count}</span>
                    <button
                      onClick={() =>
                        updateCart(product.product.id, product.count - 1)
                      }
                      className="btn btn-sm borderr p-1"
                    >
                      -
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}
