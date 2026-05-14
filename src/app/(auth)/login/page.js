import styles from "./login.module.scss";
import LoginForm from "./LoginForm";
import Link from "next/link";


export default function Login() {
  return (
    <div className={styles.loginWrapper}>     
      <main className={styles.loginWrapper__loginCard}> 
        <section className={styles.loginWrapper__loginHeader}>
          <div className={styles.loginWrapper__iconinner}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </div>  
          <h1>Sign in</h1>
          <p>to continue to your account</p>
        </section>  
        <LoginForm />        
        <section className={styles.loginWrapper__signuplink}>
           <p style={{marginBottom:"10px"}}>Don't have an account? 
            <Link href="/signup" className={styles.loginWrapper__createAccount}> Create account</Link></p>
            <Link href="/" className={styles.singupWrapper__createAccount}>Back to Home </Link>
        </section>               
      </main>
    </div>
  );
}
