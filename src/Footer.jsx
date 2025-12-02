import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="dashboard-footer">
      <div className="footer-left">© {new Date().getFullYear()} Student Dashboard</div>
      <div className="footer-center">Designed & Developed by <strong>Yasaswini</strong></div>
      <div className="footer-right">All Rights Reserved</div>
    </footer>
  );
}
