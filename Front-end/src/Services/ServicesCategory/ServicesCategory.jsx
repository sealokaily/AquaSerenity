import React from 'react';
import ServiceCategoryCard from './ServiceCategoryCard/ServiceCardCategory';
import hairLogo from '../../assets/ServicesCategory/HairServiceCover.png';
import nailLogo from '../../assets/ServicesCategory/NailServiceCover.png';
import skincareLogo from '../../assets/ServicesCategory/SkinCareServiceCover.png';
import makeupLogo from '../../assets/ServicesCategory/MakeUpServiceCover.png';
import massageLogo from '../../assets/ServicesCategory/MassageServiceCover.png';

import styles from './ServiceCategory.module.css';

function ServicesCategory({ selectedCategory, onSelectCategory }) {
  const categories = [
    { type: 'hair', title: 'Hair Service', logo: hairLogo },
    { type: 'nail', title: 'Nail Service', logo: nailLogo },
    { type: 'skincare', title: 'Skin Care', logo: skincareLogo },
    { type: 'makeup', title: 'Make Up', logo: makeupLogo },
    { type: 'massage', title: 'SPA', logo: massageLogo }
  ];

  return (
    <div className={styles.CategoryContainer}>
      {categories.map(({ type, title, logo }) => (
        <ServiceCategoryCard
          key={type}
          type={type}
          title={title}
          logo={logo}
          isSelected={selectedCategory === type}
          onSelect={onSelectCategory}
        />
      ))}
    </div>
  );
}

export default ServicesCategory;
