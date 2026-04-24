import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../auth/AuthContext";
import "./Courses.css";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState({});

  const { token, searchTerm, setSearchTerm } = useAuth();
  const navigate = useNavigate();

  
  useEffect(() => {
    const loadCourses = async () => {
      try {
        const res = await api.get("/courses/get");

        const data = Array.isArray(res.data)
          ? res.data
          : res.data?.content || [];

        setCourses(data);
      } catch (err) {
        console.error("Failed to load courses", err);
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, []);

  
  const addToCart = async (courseId) => {
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      await api.post(`/cart/add/${courseId}`);

      setMessages((prev) => ({
        ...prev,
        [courseId]: "Added to cart",
      }));

      
      setTimeout(() => navigate("/cart"), 600);
    } catch (err) {
      setMessages((prev) => ({
        ...prev,
        [courseId]:
          err.response?.data?.message || "Already in cart",
      }));
    }
  };

 
  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading courses...</p>;
  }

  
  return (
    <div className="courses-container">
      <h2 className="courses-title">Courses</h2>

      
      <div className="courses-search">
        <input
          type="text"
          placeholder="Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

     
      <div className="courses-grid">
        {filteredCourses.length === 0 && (
          <p className="empty-text">No courses found</p>
        )}

        {filteredCourses.map((course) => (
          <div className="course-card" key={course.id}>
            <div className="course-thumb">
  <img
    src={course.thumbnailUrl}
    alt={course.title}
    className="course-thumb-img"
    onError={(e) => {
      e.target.src = "https://via.placeholder.com/300x180?text=No+Image";
    }}
  />
</div>


            <h3>{course.title}</h3>
            <p className="course-price">₹{course.price}</p>

            <button
              onClick={() => addToCart(course.id)}
              className="add-btn"
            >
              Add to Cart
            </button>

            {messages[course.id] && (
              <p
                className="status"
                style={{
                  color: messages[course.id].includes("Already")
                    ? "red"
                    : "green",
                }}
              >
                {messages[course.id]}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;












