import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import "./Enrollments.css";

function Enrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      const res = await api.get("/enrollments/my");
      setEnrollments(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load enrollments");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading enrollments...</p>;
  }

  if (error) {
    return (
      <p style={{ color: "red", textAlign: "center" }}>
        {error}
      </p>
    );
  }

  return (
    <div className="enrollments-container">
      <h2 className="enrollments-title">My Enrollments</h2>

      {enrollments.length === 0 ? (
        <p className="empty-text">
          You are not enrolled in any courses yet 🎓
        </p>
      ) : (
        <div className="enrollments-list">
          {enrollments.map((enrollment) => (
            <div
              key={enrollment.enrollmentId}
              className="enrollment-card"
              onClick={() =>
                navigate(`/my-courses/${enrollment.courseId}`)
              }
            >
              <div className="thumbnail">
                {enrollment.thumbnailUrl ? (
                  <img
                    src={enrollment.thumbnailUrl}
                    alt={enrollment.courseTitle}
                  />
                ) : (
                  <div className="placeholder">Thumbnail</div>
                )}
              </div>

              <div className="enrollment-info">
                <h3>{enrollment.courseTitle}</h3>
                <p className="date">
                  Enrolled on:{" "}
                  {new Date(enrollment.enrolledAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Enrollments;


