import axios from "axios";
import dayjs from "dayjs";
import { Link, useParams } from "react-router";
import { useEffect, useState } from "react";
import Header from "../components/Header";

import "./TrackingPage.css";

const TrackingPage = ({ cart }) => {
  const { orderId, productId } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchTrackingData = async () => {
      const res = await axios.get(
        `/api/orders/${orderId}?expand=products`,
      );

      setOrder(res.data);
    };

    fetchTrackingData();
  }, [orderId]);

  if (!order) return null;

  const orderProduct = order.products.find((orderProduct) => {
    return orderProduct.productId === productId;
  });

  const totalDeliveryTimeMs =
    orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;

  const timePassedMs = dayjs().valueOf() - order.orderTimeMs;

  let progress = (timePassedMs / totalDeliveryTimeMs) * 100;

  if (progress > 100) progress = 100;

  const isPreparing = progress < 33;
  const isShipped = progress >= 33 && progress < 100;
  const isDelivered = progress === 100;

  return (
    <>
      <link rel="icon" href="/tracking-favicon.png" />
      <title>Tracking</title>

      <Header cart={cart} />

      <div className="tracking-page">
        <div className="order-tracking">
          <Link
            className="back-to-orders-link link-primary"
            href="/orders"
          >
            View all orders
          </Link>

          <div className="delivery-date">
            {progress === 100 ? "Delivered" : "Arriving"} on{" "}
            {dayjs(orderProduct.estimatedDeliveryTimeMs).format(
              "dddd, MMMM D",
            )}
          </div>

          <div className="product-info">
            {orderProduct.product.name}
          </div>

          <div className="product-info">
            Quantity: {orderProduct.product.quantity}
          </div>

          <img
            className="product-image"
            src={orderProduct.product.image}
          />

          <div className="progress-labels-container">
            <div
              className={`progress-label ${isPreparing && "current-status"}`}
            >
              Preparing
            </div>
            <div
              className={`progress-label ${isShipped && "current-status"}`}
            >
              Shipped
            </div>
            <div
              className={`progress-label ${isDelivered && "current-status"}`}
            >
              Delivered
            </div>
          </div>

          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TrackingPage;
