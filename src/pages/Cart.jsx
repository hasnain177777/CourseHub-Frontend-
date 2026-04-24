import { useEffect, useState } from "react";
import api from "../api/api";
import "./Cart.css";

function Cart() {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await api.get("/cart/my");
        setCart(res.data || { items: [] });
      } catch (err) {
        console.error(err);
        setError("Failed to load cart");
      } finally {
        setLoading(false);
      }
    };
    fetchCart();
  }, []);

  const removeFromCart = async (courseId) => {
    try {
      await api.delete(`/cart/remove/${courseId}`);
      setCart((prev) => ({
        ...prev,
        items: prev.items.filter((i) => i.courseId !== courseId),
      }));
    } catch (err) {
      console.error("Remove failed", err);
    }
  };

  const checkout = async () => {
    try {
      await api.post("/orders/checkout");
      alert("Order placed successfully!");
      setCart({ items: [] });
    } catch (err) {
      console.error("Checkout failed", err);
      alert("Checkout failed");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading cart...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  const total = cart.items.reduce(
    (sum, item) => sum + (item.price || 0),
    0
  );

  return (
    <div className="cart-page">
      <h2 className="cart-title">My Cart</h2>

      {cart.items.length === 0 ? (
        <p className="cart-empty">Your cart is empty 🛒</p>
      ) : (
        <>
          {cart.items.map((item) => (
            <div className="cart-item" key={item.courseId}>
              <div className="cart-left">
                <img
  src={item.thumbnailUrl}
  alt={item.courseTitle}
  className="cart-thumbnail"
/>

                <div>
                  <h4 className="cart-course-title">
                    {item.courseTitle}
                  </h4>
                  <p className="cart-price">₹{item.price}</p>
                </div>
              </div>

              <button
                className="cart-remove-btn"
                onClick={() => removeFromCart(item.courseId)}
              >
                Remove
              </button>
            </div>
          ))}

          <hr className="cart-divider" />

          <div className="cart-summary">
            <div className="cart-total">Total: ₹{total}</div>

            <button
              className="cart-checkout-btn"
              onClick={checkout}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;



