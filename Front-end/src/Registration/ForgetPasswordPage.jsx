import React from "react";
import styles from "./Container.module.css";
import ForgetPasswordForm from "./ForgetPassword/ForgetPasswordForm"; // Adjust the path if needed!

const ForgetPasswordPage = () => {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Left side: Forget Password Form */}
        <div className={styles.left}>
          <ForgetPasswordForm />
        </div>
      </div>
    </div>
  );
};

export default ForgetPasswordPage;
