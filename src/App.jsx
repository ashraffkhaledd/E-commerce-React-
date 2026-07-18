import React, { useContext, useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Component/Layout/Layout.jsx";
import Home from "./Component/Home/Home.jsx";
import Cart from "./Component/Cart/Cart.jsx";
import Productss from "./Component/Productss/Productss.jsx";
import Categories from "./Component/Categories/Categories.jsx";
import Brands from "./Component/Brands/Brands.jsx";
import Register from "./Component/Register/Register.jsx";
import Login from "./Component/Login/Login.jsx";
import NotFound from "./Component/NotFound/NotFound.jsx";
import ProductDetails from "./Component/ProductDetails/ProductDetails.jsx";
import CounterContextProvider from "./Context/CounterContext.js";
import { UserContext } from "./Context/UserContext.js";
import ProtectedRoute from "./Component/ProtectedRoute/ProtectedRoute.jsx";
import { Toaster } from "react-hot-toast";

export default function App() {
  let routers = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        {
          index: true,
          element: (
            <ProtectedRoute>
              {" "}
              <Home />
            </ProtectedRoute>
          ),
        },
        {
          path: "cart",
          element: (
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          ),
        },
        {
          path: "products",
          element: (
            <ProtectedRoute>
              <Productss />
            </ProtectedRoute>
          ),
        },
        {
          path: "productdetails/:id",
          element: (
            <ProtectedRoute>
              <ProductDetails />
            </ProtectedRoute>
          ),
        },
        {
          path: "categories",
          element: (
            <ProtectedRoute>
              {" "}
              <Categories />
            </ProtectedRoute>
          ),
        },
        {
          path: "brands",
          element: (
            <ProtectedRoute>
              <Brands />
            </ProtectedRoute>
          ),
        },
        { path: "register", element: <Register /> },
        { path: "login", element: <Login /> },
        { path: "*", element: <NotFound /> },
      ],
    },
  ]);
  let { setUserToken } = useContext(UserContext);
  useEffect(() => {
    if (localStorage.getItem("userToken")) {
      setUserToken(localStorage.getItem("userToken"));
    }
  }, [setUserToken]);

  return (
    <>
      <CounterContextProvider>
        <RouterProvider router={routers}></RouterProvider>
        <Toaster />
      </CounterContextProvider>
    </>
  );
}
