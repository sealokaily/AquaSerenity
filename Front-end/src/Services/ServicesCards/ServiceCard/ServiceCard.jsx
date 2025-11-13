import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './ServiceCard.module.css';

// Logos ...
import hairLogo from '../../../assets/ServicesCategory/HairServiceCover.png';
import nailLogo from '../../../assets/ServicesCategory/NailServiceCover.png';
import skinCareLogo from '../../../assets/ServicesCategory/SkinCareServiceCover.png';
import makeUpLogo from '../../../assets/ServicesCategory/MakeUpServiceCover.png';
import massageLogo from '../../../assets/ServicesCategory/MassageServiceCover.png';

// ⬇️ add your SAR icon (adjust the path to your file)
import sarIcon from '../../../assets/Sar.png';

const logos = { hair: hairLogo, nail: nailLogo, skincare: skinCareLogo, makeup: makeUpLogo, massage: massageLogo };

const ServiceCard = ({ type, name, price, description, onAdd, isAdded }) => {
  const [flipped, setFlipped] = useState(false);
  const navigate = useNavigate();

  const handleFlip = (event) => { event.preventDefault(); event.stopPropagation(); setFlipped(p => !p); };
  const logo = logos[type] || hairLogo;

  const handleBookNow = (e) => {
    e.stopPropagation();
    navigate('/checkout', { state: { selectedServices: [{ type, name, price }] } });
  };

  return (
    <div className={styles.cardContainer} onClick={handleFlip}>
      <div className={`${styles.card} ${flipped ? styles.flipped : ''}`}>
        {/* Front */}
        <div className={styles.cardFront}>
          <img src={logo} alt={`${name} Logo`} className={styles.logo} />
          <h2 className={styles.title}>{name}</h2>
        </div>

        {/* Back */}
        <div className={styles.cardBack}>
          <h2 className={styles.serviceName}>{name}</h2>

          {/* ⬇️ replaced $ with SAR icon */}
          <div className={styles.priceRow}>
            <img src={sarIcon} alt="SAR" className={styles.sarIcon} />
            <span className={styles.priceValue}>{price}</span>
          </div>

          <p className={styles.description}>{description}</p>

          <button
            type="button"
            className={`${styles.addButton} ${isAdded ? styles.added : ''}`}
            onClick={(e) => { e.stopPropagation(); if (!isAdded && onAdd) onAdd({ type, name, price }); }}
            disabled={isAdded}
          >
            {isAdded ? 'Added' : 'Add'}
          </button>

          <button type="button" className={styles.bookNowButton} onClick={handleBookNow}>
            Book now!
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
