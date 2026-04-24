import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { useEffect, useState } from "react";
import api from "../api/api";

function Header() {
    const { token, logout, searchTerm, setSearchTerm } = useAuth();
    const navigate = useNavigate();

    

    const [cartCount, setCartCount] = useState(0);

    // 🔄 Load cart count
    useEffect(() => {
        if (!token) {
            setCartCount(0);
            return;
        }

        const loadCart = async () => {
            try {
                const res = await api.get("/cart/my");
                setCartCount(res.data.items?.length || 0);
            } catch (err) {
                console.error("Failed to load cart", err);
            }
        };

        loadCart();
    }, [token]);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <header style={styles.header}>
            <nav style={styles.nav}>
                <div style={styles.left}>
                    <Link to="/" style={styles.link}>Home</Link>
                    <Link to="/courses" style={styles.link}>Courses</Link>

                    {token && (
                        <>
                            <Link to="/enrollments" style={styles.link}>Enrollments</Link>
                            <Link to="/orders" style={styles.link}>Orders</Link>
                            <input
                                type="text"
                                placeholder="Search courses..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={styles.search}
                            />

                            <Link to="/cart" style={styles.cartLink}>
                                🛒 Cart
                                {cartCount > 0 && (
                                    <span style={styles.badge}>{cartCount}</span>
                                )}
                            </Link>
                        </>
                    )}
                </div>

                <div style={styles.right}>
                    {token ? (
                        <button onClick={handleLogout} style={styles.logoutBtn}>
                            Logout
                        </button>
                    ) : (
                        <>
                            <Link to="/login" style={styles.link}>Login</Link>
                            <Link to="/register" style={styles.link}>Register</Link>
                        </>
                    )}
                </div>
            </nav>
        </header>
    );
}

export default Header;

const styles = {
    search: {
  padding: "6px 10px",
  borderRadius: "4px",
  border: "1px solid #ccc",
  outline: "none"
},

    header: {
        backgroundColor: "#111",
        padding: "12px 20px",
    },
    nav: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    },
    left: {
        display: "flex",
        gap: "16px",
    },
    right: {
        display: "flex",
        gap: "16px",
    },
    link: {
        color: "#fff",
        textDecoration: "none",
        fontWeight: "500",
    },
    cartLink: {
        color: "#fff",
        textDecoration: "none",
        position: "relative",
        fontWeight: "600",
    },
    badge: {
        position: "absolute",
        top: "-6px",
        right: "-12px",
        backgroundColor: "red",
        color: "white",
        borderRadius: "50%",
        padding: "2px 6px",
        fontSize: "12px",
    },
    logoutBtn: {
        backgroundColor: "#ff5252",
        border: "none",
        color: "white",
        padding: "6px 12px",
        cursor: "pointer",
    },
};