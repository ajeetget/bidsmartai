"use client";

import { sectionConfig } from "../config/sectionConfig";
import styles from "../companyDetails.module.scss";

const CompanySidebar = ({
  activeSection, setActiveSection, isSidebarOpen, setIsSidebarOpen,}) => {
  return (
    <>
      {isSidebarOpen && (
        <div
          className={styles.overlay}
          onClick={() => setIsSidebarOpen(false)} />
      )}

      <aside
        className={`${styles.sidebar}
        ${ isSidebarOpen ? styles.open : "" }`}>
        <ul>
            {sectionConfig.map(
            (item) => (
              <li
                key={item.id}
                className={ activeSection === item.id ? styles.active : ""
                }
                onClick={() => { setActiveSection( item.id);
                  setIsSidebarOpen(false); }}
              >
                {item.label}
              </li>
            )
            )}
        </ul>
      </aside>
    </>
  );
};

export default CompanySidebar;
