import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";

import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Enrollments from "./pages/Enrollments";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./auth/ProtectedRoute";
import Lessons from "./pages/Lessons";


function App() {
  return (
    <Routes>
  <Route element={<Layout />}>
    <Route path="/" element={<Home />} />
    <Route path="/courses" element={<Courses />} />
    <Route path="/cart" element={<Cart />} />
    <Route path="/orders" element={<Orders />} />
    <Route path="/enrollments" element={<Enrollments />} />
    <Route path="/my-courses/:courseId" element={<Lessons />} />
  </Route>

  
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
</Routes>


  );
}

export default App;

