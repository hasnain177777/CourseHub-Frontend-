import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      
      <section style={styles.hero}>
        <h1 style={styles.title}>
          Learn Skills That Matter 🚀
        </h1>
        <p style={styles.subtitle}>
          Build your career with industry-ready courses
        </p>

        <Link to="/courses">
          <button style={styles.cta}>Browse Courses</button>
        </Link>
      </section>

      
      <section style={styles.stats}>
        <div>
          <h2>50+</h2>
          <p>Courses</p>
        </div>
        <div>
          <h2>1k+</h2>
          <p>Students</p>
        </div>
        <div>
          <h2>24/7</h2>
          <p>Access</p>
        </div>
      </section>

      
      <section style={styles.bottomCta}>
        <h2>Start Learning Today</h2>
        <Link to="/register">
          <button style={styles.secondaryBtn}>Create Free Account</button>
        </Link>
      </section>
    </div>
  );
}

export default Home;

const styles = {
  hero: {
    minHeight: "80vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "40px",
  },
  title: {
    fontSize: "3rem",
    marginBottom: "12px",
  },
  subtitle: {
    fontSize: "1.2rem",
    maxWidth: "600px",
    opacity: 0.9,
  },
  cta: {
    marginTop: "24px",
    padding: "12px 28px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    background: "#fff",
    color: "#5a67d8",
    cursor: "pointer",
    fontWeight: "600",
  },
  stats: {
    display: "flex",
    justifyContent: "space-around",
    padding: "40px 20px",
    textAlign: "center",
  },
  bottomCta: {
    background: "#f7f8fc",
    padding: "50px",
    textAlign: "center",
  },
  secondaryBtn: {
    marginTop: "16px",
    padding: "10px 22px",
    fontSize: "15px",
    borderRadius: "6px",
    border: "none",
    background: "#667eea",
    color: "white",
    cursor: "pointer",
  },
};

