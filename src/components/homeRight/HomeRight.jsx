'use client'
import styles from './homeright.module.scss';
const HomeRight = () => {
    return (
        <aside className={styles.govRight}>
        <button className={styles.govRight__btn}>Click here to Login</button>
        <ul className={styles.govRight__loginPurpose}>
            <li className={styles.govRight__loginPurposeItem}>
            <a className={styles.govRight__loginPurposeLink} href="#"> Online Bidder Enrollment</a></li>
            <li className={styles.govRight__loginPurposeItem}> 
            <a className={styles.govRight__loginPurposeLink} href="#">Generate / Forgot Password?</a> </li>            
        </ul>
    
        <div className={styles.govRight__govBox}>
          <h4>Tender Search</h4>
          <input type="text" placeholder="Tender ID / Title" />
          <button>Go</button>
        </div>      
        <ul className={styles.govRight__govHelpMenu}>
          <li>Help for Contractors</li>
          <li>Information About DSC</li>
          <li>Guidelines for Hassle Free Bid</li>
          <li>FAQ</li>
          <li>Feedback</li>
        </ul>
      </aside>
    )
    
}
export default HomeRight;
