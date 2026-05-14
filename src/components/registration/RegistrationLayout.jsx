"use client";
import { useState } from "react";
import RegistrationSidebar from "./RegistrationSidebar";
import RegistrationDocViewer from "./RegistrationDocViewer";
import styles from './registration.module.scss';
function RegistrationLayout(){
    const [file, setFile] = useState("/assets/images/registration/water_resource_department/rules.pdf");
    return (
        <section className={styles.registrationLayoutWrapper}>
            <aside className={styles.registrationLayoutWrapper__sidebar}>
                <RegistrationSidebar setFile={setFile}  />
            </aside>
            <section className={styles.registrationLayoutWrapper__mainviewer}>
                <RegistrationDocViewer file={file} />
            </section>
        </section>
    )
}

export default RegistrationLayout;
