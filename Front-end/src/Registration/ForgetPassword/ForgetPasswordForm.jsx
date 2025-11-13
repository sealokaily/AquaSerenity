import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ForgetPassword.module.css";

const ForgetPasswordForm = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [timer, setTimer] = useState(0);
  const navigate = useNavigate();

  // Simulate OTP
  const [generatedOtp, setGeneratedOtp] = useState("");

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const formatTimer = (seconds) => {
    const minutes = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${secs}`;
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email.");
      return;
    }

    const fakeOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(fakeOtp);
    localStorage.setItem("resetOtp", fakeOtp);
    localStorage.setItem("resetEmail", email);

    setSuccess(`OTP sent to your email (simulated): ${fakeOtp}`);
    setError("");
    setStep(2);
    setTimer(600);
  };

  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (!/^[0-9]?$/.test(value)) return;
    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const fullOtp = otp.join("");
    if (fullOtp.length !== 6) {
      setError("Please enter the full 6-digit OTP.");
      return;
    }
    if (timer === 0) {
      setError("OTP expired. Please request a new one.");
      return;
    }
    if (fullOtp !== generatedOtp) {
      setError("Invalid OTP.");
      return;
    }

    setSuccess("OTP verified successfully!");
    setError("");
    setTimeout(() => {
      navigate("/change-password");
    }, 1000);
  };

  return (
    <form
      className={styles.formContent}
      onSubmit={step === 1 ? handleSendOtp : handleVerifyOtp}
    >
      <h2 className={styles.title}>Reset Password</h2>

      {error && <p className={styles.error}>{error}</p>}
      {success && <p className={styles.success}>{success}</p>}

      {step === 1 ? (
        <div className={styles.inputGroup}>
          <label className={styles.label}>Enter your email</label>
          <input
            type="email"
            className={styles.input}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      ) : (
        <>
          <div className={styles.otpContainer}>
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                className={styles.otpInput}
                value={digit}
                onChange={(e) => handleOtpChange(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                disabled={timer === 0}
              />
            ))}
          </div>

          {timer > 0 ? (
            <p className={styles.success}>OTP expires in: {formatTimer(timer)}</p>
          ) : (
            <p className={styles.error}>OTP expired. Please request again.</p>
          )}
        </>
      )}

      <button
        type="submit"
        className={styles.button}
        disabled={step === 2 && timer === 0}
      >
        {step === 1 ? "Send OTP" : "Verify OTP"}
      </button>
    </form>
  );
};

export default ForgetPasswordForm;
