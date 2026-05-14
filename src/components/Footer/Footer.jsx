'use client'
import styles from "./footer.module.scss";
import { FaLinkedin, FaFacebook} from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

const  Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footer__footerGrid}>
                    <section className={styles.footer__footerleft}>                      
                            <span> 
                                <img src="assets/images/bidsmartai_logo.png" alt="bidsmartai" /> 
                            </span>
                            <span>
                                <img src="assets/images/logo2.jpg" alt="new hope" />      
                            <p>NHAASCPL</p>
                            </span>                       
                    </section>
                    
                    <div className={styles.footer__quicklink}>
                        <h4>Quick Links</h4>
                        <ul className={styles.footer__footerlinks}>
                            <li className={styles.footer__footerItem}> <a href="#">Home</a> </li>
                            <li className={styles.footer__footerItem}><a href="#">Tenders</a></li>
                            <li className={styles.footer__footerItem}><a href="#">Gallery</a></li>
                            <li className={styles.footer__footerItem}><a href="#">News</a></li>
                        </ul>
                    </div>                   

                    <div className={styles.footer__followus}>
                        <h4>Follow Us</h4>
                        <div className={styles.footer__social}>
                            <FaFacebook/>
                            <FaSquareXTwitter />
                            <FaLinkedin />
                        </div>
                    </div>
                </div>  
            </div>
            <p className={styles.footer__copyright}>
                © 2026 BidSmartAi. All Rights Reserved. | Regd Address: 101 Sai Narayan Hardaspura Khgaul, Patna | Corp Office: 102, Radhika Appartment, Indrapuri, Patna 800024
            </p>
        </footer>
    )
}
export default Footer;
