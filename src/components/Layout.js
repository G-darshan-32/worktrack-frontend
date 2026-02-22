import React from "react";
import NavBar from "./NavBar";
import "../styles/Layout.css";

function Layout({ children }) {
  return (
    <div className="layout">
      <NavBar />
      <main className="layout-main">{children}</main>
    </div>
  );
}

export default Layout;
