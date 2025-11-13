import React from 'react';
import styles from './ServiceCategoryCard.module.css';

const ServiceCategoryCard = ({ type, title, logo, isSelected, onSelect }) => {
  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onSelect(type);
  };

  return (
    <div
      className={`${styles.card} ${isSelected ? styles.selected : ''}`}
      onClick={handleClick}
    >
      <img src={logo} alt={`${title} Logo`} className={styles.logo} />
      <h2 className={styles.title}>{title}</h2>
    </div>
  );
};

export default ServiceCategoryCard;
