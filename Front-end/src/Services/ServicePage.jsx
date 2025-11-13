import React, { useState } from "react";
import PageIntro from "./PageIntro/PageIntro"; 
import ServicesCategory from "./ServicesCategory/ServicesCategory"; 
import ServiceCardsContainer from "./ServicesCards/ServiceCardsContainer";
import styles from "./ServicePageContainer.module.css"; 

function ServicePage() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <div className={styles.ServicePageContainer}>
      <PageIntro />

      <ServicesCategory
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <ServiceCardsContainer categoryFilter={selectedCategory} />
    </div>
  );
}

export default ServicePage;
