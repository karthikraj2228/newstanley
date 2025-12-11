import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import Loader from "./Loader"; // <-- bring loader here

export default function Layout() {
  return (
    <div className="app-root d-flex flex-column min-vh-100">
      {/* Loader mounted in Layout so it can hide without blocking footer */}
      <Loader />

      <Header />
      <div className="flex-grow-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
