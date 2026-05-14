"use client"
import React, {useEffect} from 'react';
import styles from "./login.module.scss";
import { useDispatch, useSelector } from 'react-redux';
import { setField, loginUser } from "@/lib/store/features/loginSlice";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginForm() {
    const dispatch = useDispatch();
    const router = useRouter();
    const { email, password, user, loading, error } = useSelector(
    (state) => state.login);
    console.log('auth parameter', email, password);

    useEffect(() => {
      if (user) {router.push("/dashboard");}
    }, [user, router]);    

    const handleChange = (e) => {
        dispatch(
        setField({
            name: e.target.name,
            value: e.target.value,
        })
        );
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(loginUser({ email, password }));
    };

  return ( 
    <>
        <form className={styles.loginWrapper__loginForm} onSubmit={handleSubmit}>
          <div className={styles.loginWrapper__inputWrapper}>
            <label htmlFor="email">Email</label>     
            <input type="email" 
            value={email}
            onChange={handleChange}
            id="email" name="email" required autoComplete="email" />
          </div>
          <div className={`${styles.loginWrapper__inputWrapper} ${styles.loginWrapper__passwordWrapper}`}>
            <label htmlFor="password">Password</label>   
            <input type="password"  
            value={password} 
            onChange={handleChange}
            id="password" name="password" required autoComplete="current-password" />                    
            <button type="button" className={styles.loginWrapper__passwordToggle}>         
              <span className={styles.loginWrapper__toggleIcon}></span>
            </button>           
          </div>
          <div className={styles.loginWrapper__formOptions}>
            <div className={styles.loginWrapper__checkboxWrapper}>
                <input type="checkbox" id="remember" name="remember" />
                <label htmlFor="remember" className={styles.loginWrapper__checkboxLabel}>  Keep me signed in
                </label>
            </div>
            <Link href="/forgotpassword" className={styles.loginWrapper__forgotPassword}>Forgot password?</Link>
          </div>
          <button type="submit" className={`${styles.loginWrapper__loginbtn} ${styles.loginWrapper__materialbtn}`} disabled={loading}> {loading ? "Loading..." : "SIGN IN"} </button>
           {error && (<p style={{ color: "red" }}> {error}</p>)}
        </form>

        <section className={styles.loginWrapper__loginDivider}>
            <span>or</span>
        </section>   
        <section className={styles.loginWrapper__loginSocial}>
          <button type="button" className={`${styles.loginWrapper__socialbtn} ${styles.loginWrapper__googlematerial}`}>                   
            <div className={`${styles.loginWrapper__socialIcon} ${styles.loginWrapper__googleIcon}`}>
              <svg viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </div>
            <span>Continue with Google</span>
          </button>
        </section> 
    </>
  );
}
