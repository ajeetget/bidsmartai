import styles from "../companyDetails.module.scss";

const SectionWrapper = ({
  title,
  children,
}) => {
  return (
    <section className={styles.section}>
      {/* <div className={styles.sectionHeader}>
        <h3>{title}</h3>
        <div>
          <button className={styles.add}> Add </button>
          <button className={styles.edit}> Edit</button>
        </div>
      </div> */}
      {children}
    </section>
  );
};

export default SectionWrapper;
