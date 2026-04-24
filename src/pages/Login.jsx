import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../auth/AuthContext";

const getRoleFromToken = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role || payload.authorities?.[0] || "USER";
  } catch {
    return "USER";
  }
};
function Login() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    }else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  if (!validate()) return;

  setLoading(true);

  try {
    const res = await api.post("/auth/login", form);

// backend returns JWT string directly
const token = res.data;

//  extract role from JWT
const role = getRoleFromToken(token);

// store role (used by AdminProtectedRoute)
localStorage.setItem("role", role);

// update auth context
login(token, { email: form.email, role });

//  role-based navigation
if (role === "ADMIN" || role === "ROLE_ADMIN") {
  navigate("/admin/dashboard");
} else {
  navigate("/");
}
  } catch (err) {
    setErrors({
      form: err.response?.data?.message || "Invalid credentials"
    });
  } finally {
    setLoading(false);
  }
};


  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back 👋</h2>
        <p style={styles.subtitle}>Login to continue learning</p>

        {errors.form && <p style={styles.formError}>{errors.form}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              style={styles.input}
            />
            {errors.email && <p style={styles.error}>{errors.email}</p>}
          </div>

          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              style={styles.input}
            />
            {errors.password && (
              <p style={styles.error}>{errors.password}</p>
            )}
          </div>

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p style={styles.footerText}>
          Don’t have an account?{" "}
          <Link to="/register" style={styles.link}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)"
  },
  card: {
    backgroundColor: "#fff",
    padding: "32px",
    width: "380px",
    borderRadius: "12px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
    textAlign: "center"
  },
  title: {
    marginBottom: "6px"
  },
  subtitle: {
    color: "#666",
    marginBottom: "20px",
    fontSize: "14px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px"
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
    outline: "none"
  },
  button: {
    marginTop: "6px",
    padding: "12px",
    backgroundColor: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer"
  },
  error: {
    color: "red",
    fontSize: "12px",
    textAlign: "left",
    marginTop: "4px"
  },
  formError: {
    color: "red",
    fontSize: "13px",
    marginBottom: "10px"
  },
  footerText: {
    marginTop: "16px",
    fontSize: "14px"
  },
  link: {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "500"
  }
};
