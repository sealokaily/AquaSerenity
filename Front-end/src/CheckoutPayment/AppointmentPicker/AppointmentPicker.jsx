import React, { useMemo, useState, useEffect } from 'react';
import styles from './AppointmentPicker.module.css';

const DEFAULT_SLOTS = [
  '09:00','09:30','10:00','10:30','11:00','11:30',
  '12:00','12:30','13:00','13:30','14:00','14:30',
  '15:00','15:30','16:00','16:30','17:00','17:30','18:00'
];

export default function AppointmentPicker({ value, onChange, disabled = false }) {
  const [date, setDate] = useState(value?.date || '');
  const [time, setTime] = useState(value?.time || '');

  // In real app, fetch availability for `date` here
  const slots = useMemo(() => DEFAULT_SLOTS, []);

  // keep parent in sync
  useEffect(() => {
    onChange?.({ date, time, isValid: Boolean(date && time) });
  }, [date, time]);

  const minDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 0); // earliest = today
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  return (
    <section className={styles.card} aria-disabled={disabled}>
      <h2 className={styles.title}>Appointment Details</h2>

      <div className={styles.row}>
        <label className={styles.label}>
          Date
          <input
            type="date"
            className={styles.input}
            min={minDate}
            value={date}
            onChange={(e) => { setDate(e.target.value); setTime(''); }}
            disabled={disabled}
          />
        </label>
      </div>

      <div className={styles.slotGrid}>
        {slots.map((t) => {
          const isSelected = t === time;
          const isDisabled = disabled || !date; // require date first
          return (
            <button
              key={t}
              type="button"
              className={`${styles.slot} ${isSelected ? styles.selected : ''}`}
              disabled={isDisabled}
              onClick={() => setTime(t)}
              aria-pressed={isSelected}
            >
              {t}
            </button>
          );
        })}
      </div>
    </section>
  );
}
