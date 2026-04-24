import { useEffect, useState } from "react";
import api from "../api/api";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders/my");
      setOrders(res.data);
    } catch (err) {
      console.error("Failed to load orders", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const completeOrder = async (orderId) => {
    try {
      await api.post(`/orders/${orderId}/complete`);
      fetchOrders();
    } catch (err) {
      alert("Unable to complete order");
    }
  };

  const cancelOrder = async (orderId) => {
    try {
      await api.put(`/orders/cancel/${orderId}`);
      fetchOrders();
    } catch (err) {
      alert("Unable to cancel order");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading orders...</p>;

  return (
    <div className="orders-container">
      <h2>My Orders</h2>

      {orders.length === 0 && <p>No orders found.</p>}

      {orders.map((order) => (
        <div key={order.orderId} className="order-card">
          <div className="order-header">
            <span><strong>Order #{order.orderId}</strong></span>
            <span className={`status ${order.status.toLowerCase()}`}>
              {order.status}
            </span>
          </div>

          <p>Date: {new Date(order.orderDate).toLocaleString()}</p>
          <p>Total: ₹{order.totalAmount}</p>

          <div className="order-items">
            {order.items.map((item) => (
              <div key={item.courseId} className="order-item">
                <img
                  src={item.thumbnailUrl || "/placeholder.png"}
                  alt={item.courseTitle}
                />
                <span>{item.courseTitle}</span>
              </div>
            ))}
          </div>

          {order.status === "PENDING" && (
            <div className="order-actions">
              <button
                className="complete-btn"
                onClick={() => completeOrder(order.orderId)}
              >
                Complete Order
              </button>

              <button
                className="cancel-btn"
                onClick={() => cancelOrder(order.orderId)}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Orders;






