import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ add this
import styles from "./Container.module.css";
import LoginForm from "./Login/LoginForm";

function Login() {
  const navigate = useNavigate(); // ✅ initialize
  const handleLogin = ({ identifier, password }) => {
    console.log("Logging in with:", identifier, password);
  };

  const handleSignUp = () => {
    navigate("/create-account"); // ✅ redirect to /create-account
  };

  return (
    <div className={styles.page}>
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.left}>
            <LoginForm onSubmit={handleLogin} />
            <p className={styles.orText}>- OR -</p>
            <p className={styles.signupText}>
              Don't have an account?{" "}
              <span className={styles.signupLink} onClick={handleSignUp}>
                Sign-Up
              </span>
            </p>
          </div>
          <div className={styles.right}></div>
        </div>
      </div>
    </div>
  );
}

export default Login;
