import React, { useState } from "react";

import FeaturedProducts from "../FeaturedProducts/FeaturedProducts.jsx";
import MainSlider from "../MainSlider/MainSlider.jsx";
export default function Home() {
  return (
    <>
      <MainSlider></MainSlider>
      <FeaturedProducts></FeaturedProducts>
    </>
  );
}
