import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./LoginForm.module.css";


function LoginForm({ onSubmit }) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!identifier || !password) {
      setError("Please fill in all fields");
      return;
    }

    setError(""); // Clear error
    if (onSubmit) {
      onSubmit({ identifier, password });
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.formTitle}>Login to your Account</h2>

      {error && <p className={styles.error} role="alert">{error}</p>}

      <div className={styles.inputGroup}>
        <label className={styles.label}>Username or Email</label>
        <div className={styles.inputWrapper}>
          <input
            type="text"
            className={styles.input}
            placeholder="Enter your username or email"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
            aria-label="Username or Email"
          />
        </div>
      </div>

      <div className={styles.inputGroup}>
        <label className={styles.label}>Password</label>
        <div className={styles.inputWrapper}>
          <input
            type={showPassword ? "text" : "password"}
            className={styles.input}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            aria-label="Password"
          />
          <button
            type="button"
            className={styles.toggleButton}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <div className={styles.forgotPassword}>
            <Link to="/forgot-password" className={styles.forgotLink}>
                Forgot Password?
             </Link>
        </div>

      </div>

      <button type="submit" className={styles.submitButton}>
        Login
      </button>
    </form>
  );
}

export default LoginForm;
