import axios from "axios";
import { useEffect, useState } from "react";

import Header from "../../components/Header";
import ProductsGrid from "./ProductsGrid";

import "./HomePage.css";

const HomePage = ({ cart, loadCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getHomeData = async () => {
      const res = await axios.get(
        "http://localhost:3000/api/products",
      );
      setProducts(res.data);
    };

    getHomeData();
  }, []);

  return (
    <>
      <link rel="icon" href="/home-favicon.png" />
      <title>Ecommerce Project</title>

      <Header cart={cart} />

      <div className="home-page">
        <ProductsGrid products={products} loadCart={loadCart} />
      </div>
    </>
  );
};

export default HomePage;
