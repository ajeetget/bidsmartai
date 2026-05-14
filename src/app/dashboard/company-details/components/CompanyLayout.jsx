"use client";

import { useState } from "react";
import { sectionConfig } from "../config/sectionConfig";
import CompanySidebar from "./CompanySidebar";
import MobileHeader from "./MobileHeader";
import styles from "../companyDetails.module.scss";

const CompanyLayout = () => {
  const [activeSection, setActiveSection] = useState("about");
  const [isSidebarOpen, setIsSidebarOpen] =  useState(false);

  const ActiveComponent = sectionConfig.find( (item) => item.id === activeSection
    )?.component;

  return (
    <div className={styles.layout}>
      <MobileHeader  setIsSidebarOpen={ setIsSidebarOpen} />

      <CompanySidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      <main className={styles.content}>
        {ActiveComponent && (
          <ActiveComponent />
        )}
      </main>
    </div>
  );
};

export default CompanyLayout;
