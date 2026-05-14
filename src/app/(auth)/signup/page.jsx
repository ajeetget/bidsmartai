import styles from "./signup.module.scss";
import Link from "next/link";
import SignupForm from "./SignupForm";


export default function Signup() {
  return (
    <div className={styles.singupWrapper}>     
      <main className={styles.singupWrapper__loginCard}> 
        <section className={styles.singupWrapper__loginHeader}>
          <div className={styles.singupWrapper__iconinner}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </div>  
          <h1>Sign up</h1>
          <p>to create your account</p>
        </section>  
        <SignupForm />        
        <section className={styles.singupWrapper__signuplink}>
            <p style={{marginBottom:"10px"}}>Already Sign up an account? 
            <Link href="/login" className={styles.singupWrapper__createAccount}>Login </Link></p>
             <Link href="/" className={styles.singupWrapper__createAccount}>Back to Home </Link>

        </section>               
      </main>
      </div>
  );
}
