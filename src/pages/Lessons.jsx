import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import "./Lessons.css";

function Lessons() {
  const { courseId } = useParams();

  const [lessons, setLessons] = useState([]);
  const [activeLesson, setActiveLesson] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        const res = await api.get(`/lessons/course/${courseId}`);
        setLessons(res.data);
        if (res.data.length > 0) {
          setActiveLesson(res.data[0]);
        }
      } catch (err) {
        console.error("Failed to load lessons", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLessons();
  }, [courseId]);

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading lessons...</p>;
  }

  return (
    <div className="lessons-page">
      {/* LEFT: VIDEO PLAYER */}
      <div className="video-section">
        {activeLesson ? (
          <>
            <iframe
              src={activeLesson.videoUrl}
              title={activeLesson.title}
              frameBorder="0"
              allowFullScreen
            ></iframe>

            <h2>{activeLesson.title}</h2>
            <p>{activeLesson.description}</p>
          </>
        ) : (
          <p>Select a lesson</p>
        )}
      </div>

      {/* RIGHT: LESSON LIST */}
      <div className="lesson-list">
        <h3>Lessons</h3>

        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className={`lesson-item ${
              activeLesson?.id === lesson.id ? "active" : ""
            }`}
            onClick={() => setActiveLesson(lesson)}
          >
            <span className="lesson-number">{lesson.lessonOrder}.</span>
            <span>{lesson.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Lessons;
