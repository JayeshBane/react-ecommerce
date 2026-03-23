import axios from "axios";
import { useEffect, useState, Fragment } from "react";

import Header from "../../components/Header";
import OrdersGrid from "./OrdersGrid";

import "./OrdersPage.css";

const OrdersPage = ({ cart, loadCart }) => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrdersData = async () => {
      const res = await axios.get("/api/orders?expand=products");

      setOrders(res.data);
    };

    fetchOrdersData();
  }, []);

  return (
    <>
      <link rel="icon" href="/orders-favicon.png" />
      <title>Orders</title>

      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <OrdersGrid orders={orders} loadCart={loadCart} />
      </div>
    </>
  );
};

export default OrdersPage;
