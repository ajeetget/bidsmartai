"use client";
import { useState } from "react";
import styles from './registration.module.scss';
import { registrationTabs } from '@/data/registrationTabData';
function RegistrationSidebar({ setFile }){ 
     const [activeTab, setActiveTab] = useState("water");
  const [activeSubTab, setActiveSubTab] = useState("rules");
  const [openTab, setOpenTab] = useState("water"); 

   const handleTabClick = (tab) => {

    if (tab.children) {
      setOpenTab(openTab === tab.id ? null : tab.id);
      setActiveTab(tab.id);
    } else {
      setActiveTab(tab.id);
      setActiveSubTab(null);
      setFile(tab.file);
    }
  };

  const handleSubTabClick = (tabId, sub) => {
    setActiveTab(tabId);
    setActiveSubTab(sub.id);
    setFile(sub.file);
  };
    return (
        <div className={styles.sidebarWrapper}>            
        {registrationTabs.map((tab) => (
            <div key={tab.id}>         
                <button
                    className={`${styles.tabBtn} ${activeTab === tab.id ? styles.activeTab : ""}`}
                    onClick={() => handleTabClick(tab)}>
                    {tab.title}
                    {tab.children && (
                    <span className={styles.arrow}>
                        {openTab === tab.id ? "−" : "+"}
                    </span>
                    )}
                </button>

                {/* SUB TABS */}
                {tab.children && openTab === tab.id && (
                    <div className={styles.subTabs}>
                    {tab.children.map((sub) => (
                        <button
                        key={sub.id}
                        className={`${styles.subTabBtn} ${
                            activeSubTab === sub.id ? styles.activeSubTab : ""
                        }`}
                        onClick={() => handleSubTabClick(tab.id, sub)}
                        >
                        {sub.title}
                        </button>
                    ))}
                    </div>
                )}
            </div>
        ))}
        </div>
    )
}

export default RegistrationSidebar;
