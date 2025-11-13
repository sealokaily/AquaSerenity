import React, { useState } from 'react';
import styles from './CreateAccount.module.css';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import Select from 'react-select';

const roleOptions = [
  { value: "User", label: "User 👤" },
  { value: "Admin", label: "Admin 🛠️" },
];

const CreateAccountForm = () => {
  const [role, setRole] = useState('User'); // default
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMatch, setPasswordMatch] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setPasswordMatch(false);
      return;
    }

    setPasswordMatch(true);

    const formData = {
      username,
      email,
      phoneNumber,
      password,
      role,
    };

    console.log("Account Created:", formData);
    alert("Account created successfully (frontend only)");
  };

  return (
    <div className={styles.formContainer}>
      <h1 className={styles.title}>Create your Account</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.inputGroup}>
          <label className={styles.label}>Username *</label>
          <input
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            className={styles.input}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Email *</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className={styles.input}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Phone Number *</label>
          <PhoneInput
            country={'sa'}
            value={phoneNumber}
            onChange={setPhoneNumber}
            inputProps={{ name: "phoneNumber", required: true }}
            inputStyle={{
              width: '100%',
              padding: '10px',
              fontSize: '14px',
              borderRadius: '8px',
              border: '1px solid #ccc'
            }}
            buttonStyle={{
              borderRadius: '8px 0 0 8px',
              border: '1px solid #ccc',
              backgroundColor: '#f0f0f0'
            }}
            containerStyle={{ width: '100%' }}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Role *</label>
          <Select
            options={roleOptions}
            value={roleOptions.find(option => option.value === role)}
            onChange={(selected) => setRole(selected.value)}
            className={styles.customSelect}
            classNamePrefix="select"
            placeholder="Select your role"
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className={styles.input}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            className={`${styles.input} ${!passwordMatch ? styles.inputError : ''}`}
          />
          {!passwordMatch && (
            <p className={styles.error}>Passwords do not match</p>
          )}
        </div>

        <button type="submit" className={styles.submitButton}>
          Create Account
        </button>
      </form>
    </div>
  );
};

export default CreateAccountForm;
