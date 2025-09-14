import Bars from "@/shared/components/Bars";
import Bars2 from "@/shared/components/Bars2";
import FreeDelivery from "@/shared/components/free-delivery";
import HeaderProductCategories from "@/shared/components/header-product-categories";
import Main from "@/shared/components/main";
import Popular from "@/shared/components/popular";
import ProductCategories from "@/shared/components/product-categories";
import ScrollToTop from "@/shared/components/scroll-top";
import Slider from "@/shared/components/Slider";
import React from "react";

export default function Home() {
  return (
    <React.Fragment>
      <HeaderProductCategories />
      <Main />
      <Popular />
      <ProductCategories />
      <Slider />
      <FreeDelivery />
      <Bars2 />
      <ProductCategories />
      <Bars />
      <ProductCategories />
      <ScrollToTop />
    </React.Fragment>
  );
}
