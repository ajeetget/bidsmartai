'use client'
import styles from './homeMiddle.module.scss';
import TenderTable from './TenderTable';

const HomeMiddle = () => {
    return (
        <section className={styles.govCenter}> 
            <div className={`${styles.govCenter__govBox} ${styles.govCenter__welcomeBox}`}>
                <h1>Welcome to BidSmartAi System</h1>
                <p>
                    The BidSmartAi System enables tenderers to download tender schedules free of cost and submit bids online through this portal.
                </p>
            </div>
                
            <div className={styles.govCenter__govBox}>
                <h3 className={styles.govCenter__govTitle}>Latest Tenders</h3>
               <TenderTable />  
                <div className={styles.govCenter__latestUpdate}>
                    <p>Latest Tenders updates every 15 mins.</p>
                    <button>More...</button>
                </div>
            </div>
        </section>
    )
}
export default HomeMiddle;
