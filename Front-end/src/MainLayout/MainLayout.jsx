import React from "react";
import Header from "../Header/Header.jsx";
import styles from "./MainLayout.module.css";
import { Outlet, useLocation } from "react-router-dom";

// Utility: Convert route path to readable title & breadcrumb
const getPageInfo = (pathname) => {
  const segments = pathname.replace(/^\/+|\/+$|\/+(?=\/)/g, '').split("/");
  const title = segments[segments.length - 1]
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
  const breadcrumb = segments
    .map((seg) => seg.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()))
    .join(" > ");
  return { title, breadcrumb };
};

const MainLayout = () => {
  const location = useLocation();
  const { title, breadcrumb } = getPageInfo(location.pathname);

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.mainContent}>
        <Header/>
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
