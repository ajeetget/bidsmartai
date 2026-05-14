"use client"
import styles from './dashboardHeader.module.scss';
import Link from 'next/link';


const DashboardHeader = () => {

    return(
        <div className={styles.dashboardHeaderWrapper}>
            <Link href="/dashboard"> Profile </Link>
            <Link href="/dashboard/company-details"> Conpany Details </Link>
            <Link href="/dashboard/application"> Applications </Link>
        </div>
    )

}
export default DashboardHeader;
