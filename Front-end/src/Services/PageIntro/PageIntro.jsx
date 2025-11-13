import React from "react";
import styles from "./PageIntro.module.css";

function PageIntro() {
  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>Our Services – Designed for Your Serenity</h1>
      <p className={styles.pageDescription}>
        
        At AquaSerenity, your well-being is our priority. Whether you're
        seeking deep relaxation, skin rejuvenation, or a quick escape between
        meetings — we’ve crafted a range of services tailored just for NWC
        staff.{"\n\n"}
        Explore our carefully selected treatments below and choose the
        experience that speaks to your body and mind. Every service is
        delivered with care, professionalism, and the tranquil touch you
        deserve.{"\n\n"}
        It’s your moment. Let’s make it restorative.
      </p>
    </div>
  );
}

export default PageIntro;
