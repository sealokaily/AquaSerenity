import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ChangePassword.module.css";

const ChangePassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!newPassword.trim() || !confirmPassword.trim()) {
      setError("All fields are required.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSuccess("Password reset successfully!");
    setError("");

    // Clear mock email and OTP
    localStorage.removeItem("resetEmail");
    localStorage.removeItem("resetOtp");

    setTimeout(() => {
      navigate("/login");
    }, 2000);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.formTitle}>Change Your Password</h2>

      {error && <p className={styles.error}>{error}</p>}
      {success && <p className={styles.success}>{success}</p>}

      <div className={styles.inputGroup}>
        <label className={styles.label}>New Password</label>
        <input
          type="password"
          className={styles.input}
          placeholder="Enter new password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
      </div>

      <div className={styles.inputGroup}>
        <label className={styles.label}>Confirm New Password</label>
        <input
          type="password"
          className={styles.input}
          placeholder="Confirm new password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      </div>

      <button type="submit" className={styles.button}>
        Change Password
      </button>
    </form>
  );
};

export default ChangePassword;
