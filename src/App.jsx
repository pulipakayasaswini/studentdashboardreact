import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { StudentsProvider } from "./context/StudentsContext";
import Navbar from "./components/Navbar";       
import Home from "./pages/Home";
import StudentsList from "./pages/StudentsList";
import AddStudent from "./pages/AddStudent";
import StudentDetails from "./pages/StudentDetails";
import "./assets/styles.css";
import Footer from "./Footer";

export default function App() {
  return (
    <StudentsProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/students" element={<StudentsList />} />
          <Route path="/add" element={<AddStudent />} />
          <Route path="/students/:id" element={<StudentDetails />} />
        </Routes>
      </Router>
      <Footer />
    </StudentsProvider>
  );
}
