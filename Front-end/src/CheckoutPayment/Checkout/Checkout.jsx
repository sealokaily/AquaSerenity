import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import CardPaymentForm from '../CardPaymentForm/CardPaymentForm';
import AppointmentPicker from '../AppointmentPicker/AppointmentPicker';
import styles from './Checkout.module.css';
import sarIcon from '../../assets//Sar.png';

export default function Checkout() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const selectedServices = state?.selectedServices ?? [];

  const [selectedDateTime, setSelectedDateTime] = useState(null);

  const totalPrice = useMemo(
    () => selectedServices.reduce((sum, s) => sum + (s.price || 0), 0),
    [selectedServices]
  );

  const handlePaymentSubmit = (formData) => {
    console.log('Payment form data:', formData, 'Date/Time:', selectedDateTime);
    navigate('/confirmation', { state: { selectedServices, totalPrice, selectedDateTime } });
  };

  if (!selectedServices.length) {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h2 className={styles.heading}>Checkout</h2>
          <p className={styles.empty}>No services in your cart.</p>
          <button className={styles.backBtn} onClick={() => navigate(-1)}>Go back</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {/* Order Summary */}
        <section className={styles.card}>
          <h2 className={styles.heading}>Order Summary</h2>
          <div className={styles.list}>
            {selectedServices.map((s, idx) => (
              <div key={`${s.type}-${idx}`} className={styles.row}>
                <span className={styles.name}>{s.name}</span>
                <div className={styles.priceRow}>
                  <img src={sarIcon} alt="SAR" className={styles.sarIcon} />
                  <span className={styles.priceValue}>{s.price}</span>
                </div>
              </div>
            ))}

            {/* Date/Time row */}
            {selectedDateTime && (
              <div className={styles.row}>
                <span className={styles.name}>Date & Time</span>
                <span className={styles.value}>
                  {selectedDateTime.date} at {selectedDateTime.time}
                </span>
              </div>
            )}

            <div className={styles.totalRow}>
              <span>Total</span>
              <div className={styles.priceRow}>
                <img src={sarIcon} alt="SAR" className={styles.sarIcon} />
                <span className={styles.priceValue}>{totalPrice}</span>
              </div>
            </div>
          </div>

          {/* Appointment Picker */}
          <AppointmentPicker onChange={setSelectedDateTime} />
        </section>

        {/* Payment Form */}
        <section>
          <CardPaymentForm
            totalPrice={totalPrice}
            onSubmit={handlePaymentSubmit}
            disabled={!selectedDateTime}
          />
        </section>
      </div>
    </div>
  );
}
