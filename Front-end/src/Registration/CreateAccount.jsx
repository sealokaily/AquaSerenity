import React from "react";
import styles from "./Container.module.css";
import CreateAccountForm from "./CreateAccount/CreateAccountForm";

const CreateAccount = () => {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Left side: Form */}
        <div className={styles.left}>
          <CreateAccountForm />
        </div>
      </div>
    </div>
  );
};

export default CreateAccount;
