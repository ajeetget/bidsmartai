import styles from './forgotpassword.module.scss';
//import Link from 'next/link';

function ForgotPassword(){
 return(
     <div className={styles.loginWrapper}>     
          <main className={styles.loginWrapper__loginCard}> 
            <section className={styles.loginWrapper__loginHeader}>
              <div className={styles.loginWrapper__iconinner}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="7" cy="15" r="4"></circle>
                    <path d="M11 15h9"></path>
                    <path d="M18 12v6"></path>
                    <path d="M21 12v6"></path>
                </svg>
              </div>  
              <h1>Forgot Password?</h1>
              <p>Enter the Email to reset your password.</p>
              
            </section>  
            <section className={styles.loginWrapper__loginForm}>
              <div className={styles.loginWrapper__inputWrapper}>
                <label htmlFor="email">Email</label>     
                <input type="email" id="email" name="email" required autoComplete="email" />
              </div>  
              <button style={{marginBottom:"10px"}} type="submit" className={`${styles.loginWrapper__loginbtn} ${styles.loginWrapper__materialbtn}`}> CONTINUE </button>
            </section>    
            {/* <Link href="/" className={styles.singupWrapper__createAccount}>Back to Home </Link>                     */}
          </main>
        </div>
 )
}

export default ForgotPassword
