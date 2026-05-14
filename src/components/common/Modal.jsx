"use client";
import styles from "./model.module.scss";

const Modal = ({ isOpen, onClose, title, children}) => {

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalBox}>
        <div className={styles.modalHeader}>
          <h3>{title}</h3>
          <button onClick={onClose}> ✖ </button>
        </div>

        <div className={styles.modalBody}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
