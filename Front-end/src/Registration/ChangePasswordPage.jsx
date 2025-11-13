import React from "react";
import styles from "./Container.module.css";
import ChangePassword from "./ForgetPassword/ChangePassword"; // Adjust if needed

const ChangePasswordPage = () => {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Left side: Form */}
        <div className={styles.left}>
          <ChangePassword />
        </div>
      </div>
    </div>
  );
};

export default ChangePasswordPage;
