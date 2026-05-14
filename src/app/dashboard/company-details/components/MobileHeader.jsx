"use client";
import styles from "../companyDetails.module.scss";

const MobileHeader = ({ setIsSidebarOpen,}) => {
  return (
    <header className={styles.mobileHeader}>
      <button className={styles.menuBtn}
        onClick={() => setIsSidebarOpen(true) }>
        ☰
      </button>     
    </header>
  );
};

export default MobileHeader;
