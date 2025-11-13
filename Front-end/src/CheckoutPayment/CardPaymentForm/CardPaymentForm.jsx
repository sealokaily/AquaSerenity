import React, { useState } from 'react';
import styles from './CardPaymentForm.module.css';
import sarIcon from '../../assets/Sar.png'; // <-- adjust path if needed

function luhnCheck(cardNumber) {
  const digits = cardNumber.replace(/\s+/g, '').split('').reverse().map(Number);
  const sum = digits.reduce((acc, d, i) => {
    if (i % 2 === 1) {
      let x = d * 2;
      if (x > 9) x -= 9;
      return acc + x;
    }
    return acc + d;
  }, 0);
  return sum % 10 === 0;
}

function formatCardNumber(value) {
  return value.replace(/\D/g, '').slice(0, 19).replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function isExpiryValid(exp) {
  const m = /^(\d{2})\/(\d{2})$/.exec(exp);
  if (!m) return false;
  const mm = parseInt(m[1], 10);
  const yy = parseInt(m[2], 10);
  if (mm < 1 || mm > 12) return false;

  const year = 2000 + yy;
  const now = new Date();
  const expDate = new Date(year, mm, 0, 23, 59, 59);
  return expDate >= now;
}

export default function CardPaymentForm({ totalPrice, onSubmit, disabled = false }) {
  const [form, setForm] = useState({ name: '', number: '', expiry: '', cvv: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (field) => (e) => {
    let val = e.target.value;
    if (field === 'number') val = formatCardNumber(val);
    if (field === 'expiry') val = formatExpiry(val);
    if (field === 'cvv') val = val.replace(/\D/g, '').slice(0, 4);
    setForm((f) => ({ ...f, [field]: val }));
  };

  const validate = () => {
    const newErr = {};
    if (!form.name.trim()) newErr.name = 'Cardholder name is required.';
    const rawNum = form.number.replace(/\s+/g, '');
    if (rawNum.length < 13 || !luhnCheck(rawNum)) newErr.number = 'Enter a valid card number.';
    if (!isExpiryValid(form.expiry)) newErr.expiry = 'Expiry must be MM/YY and not in the past.';
    if (!/^\d{3,4}$/.test(form.cvv)) newErr.cvv = 'CVV must be 3–4 digits.';
    setErrors(newErr);
    return Object.keys(newErr).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (disabled) return;
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate aria-disabled={disabled}>
      <div className={styles.field}>
        <h2 className={styles.heading}>Card Information</h2>
        <label>Cardholder Name</label>
        <input
          type="text"
          placeholder="e.g., Layan A."
          value={form.name}
          onChange={handleChange('name')}
          className={errors.name ? styles.invalid : ''}
          disabled={disabled}
        />
        {errors.name && <span className={styles.error}>{errors.name}</span>}
      </div>

      <div className={styles.field}>
        <label>Card Number</label>
        <input
          inputMode="numeric"
          placeholder="1234 5678 9012 3456"
          value={form.number}
          onChange={handleChange('number')}
          className={errors.number ? styles.invalid : ''}
          disabled={disabled}
        />
        {errors.number && <span className={styles.error}>{errors.number}</span>}
      </div>

      <div className={styles.rowSplit}>
        <div className={styles.field}>
          <label>Expiry (MM/YY)</label>
          <input
            inputMode="numeric"
            placeholder="MM/YY"
            value={form.expiry}
            onChange={handleChange('expiry')}
            className={errors.expiry ? styles.invalid : ''}
            disabled={disabled}
          />
          {errors.expiry && <span className={styles.error}>{errors.expiry}</span>}
        </div>
        <div className={styles.field}>
          <label>CVV</label>
          <input
            inputMode="numeric"
            placeholder="123"
            value={form.cvv}
            onChange={handleChange('cvv')}
            className={errors.cvv ? styles.invalid : ''}
            disabled={disabled}
          />
          {errors.cvv && <span className={styles.error}>{errors.cvv}</span>}
        </div>
      </div>

      <button type="submit" className={styles.payBtn} disabled={disabled}>
        Pay&nbsp;
        <span className={styles.currencyBadge}>
          <img src={sarIcon} alt="SAR" className={styles.sarIcon} />
        </span>
        <span className={styles.priceValue}>{totalPrice}</span>
      </button>
    </form>
  );
}
