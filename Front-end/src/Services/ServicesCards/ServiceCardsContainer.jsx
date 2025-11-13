import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ServiceCard from './ServiceCard/ServiceCard';
import styles from './ServiceCardsContainer.module.css';
import sarIcon from '../../assets/Sar.png'; // ⬅️ adjust path if needed

const servicesData = [
  { type: 'hair', name: 'Hair Service', price: 50, description: 'Professional hair styling and care.' },
  { type: 'nail', name: 'Nail Service', price: 40, description: 'Manicure and pedicure treatments.' },
  { type: 'skincare', name: 'Skin Care', price: 60, description: 'Rejuvenating facial and skin treatments.' },
  { type: 'makeup', name: 'Makeup Service', price: 55, description: 'Professional makeup application.' },
  { type: 'massage', name: 'Massage Service', price: 70, description: 'Relaxing massage treatments.' },
];

function ServiceCardsContainer({ categoryFilter }) {
  const [selectedServices, setSelectedServices] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const filteredServices = categoryFilter
    ? servicesData.filter(service => service.type === categoryFilter)
    : [];

  const handleAdd = (service) => {
    setSelectedServices(prev =>
      prev.some(s => s.type === service.type) ? prev : [...prev, service]
    );
  };

  const handleRemove = (type) => {
    setSelectedServices(prev => prev.filter(s => s.type !== type));
  };

  const handleClearAll = () => {
    setSelectedServices([]);
    setIsModalOpen(false);
  };

  const handleProceed = () => {
    navigate('/checkout', { state: { selectedServices } });
    setIsModalOpen(false);
  };

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const totalPrice = selectedServices.reduce((sum, s) => sum + (s.price || 0), 0);

  return (
    <div className={styles.container}>
      <div className={styles.cardsRow}>
        {filteredServices.length > 0 ? (
          filteredServices.map(({ type, name, price, description }) => (
            <div key={type} style={{ margin: '0 10px', cursor: 'pointer' }}>
              <ServiceCard
                type={type}
                name={name}
                price={price}
                description={description}
                onAdd={handleAdd}
                isAdded={selectedServices.some(s => s.type === type)}
                onBook={({ type, name, price }) => {
                  console.log('Book now:', { type, name, price, selectedServices });
                }}
              />
            </div>
          ))
        ) : (
          <div className={styles.noSelection}>
            Please select a category to see services.
          </div>
        )}
      </div>

      {selectedServices.length > 0 && (
        <button
          className={styles.fab}
          onClick={handleOpenModal}
          aria-label="Open selected services"
          title="Open selected services"
        >
          Selected ({selectedServices.length})
        </button>
      )}

      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={handleCloseModal} role="dialog" aria-modal="true">
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={handleCloseModal} aria-label="Close">×</button>

            <div className={styles.modalHeader}>
              <h3>Selected Services</h3>
              <span className={styles.badge}>{selectedServices.length}</span>
            </div>

            <div className={styles.selectedList}>
              {selectedServices.length === 0 ? (
                <div className={styles.emptyState}>No services selected.</div>
              ) : (
                selectedServices.map((s) => (
                  <div key={s.type} className={styles.row}>
                    <span className={styles.name}>{s.name}</span>
                    <div className={styles.rowRight}>
                      <img src={sarIcon} alt="SAR" className={styles.sarIcon} />
                      <span className={styles.priceValue}>{s.price}</span>
                      <button
                        className={styles.removeBtn}
                        onClick={() => handleRemove(s.type)}
                        aria-label={`Remove ${s.name}`}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className={styles.modalFooter}>
              <div className={styles.footerLeft}>
                <span className={styles.footerTotalLabel}>Total</span>
                <img src={sarIcon} alt="SAR" className={styles.sarIcon} />
                <span className={styles.footerTotalValue}>{totalPrice}</span>
              </div>
              <div className={styles.footerActions}>
                <button
                  className={styles.clearBtn}
                  onClick={handleClearAll}
                  disabled={selectedServices.length === 0}
                >
                  Clear All
                </button>
                <button
                  className={styles.proceedBtn}
                  onClick={handleProceed}
                  disabled={selectedServices.length === 0}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default ServiceCardsContainer;
