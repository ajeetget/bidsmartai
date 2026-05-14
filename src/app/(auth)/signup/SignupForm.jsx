"use client"
import React, {useState, useEffect} from 'react';
import styles from "./signup.module.scss";
import { useDispatch, useSelector } from 'react-redux';
import { signupUser } from "@/lib/store/features/signupSlice";
import { useRouter } from "next/navigation";

export default function SignupForm() {
    const initialState = {
        name: "", email: "", phone: "", password: "", confirmpassword: ""};
    const [formData, setFormData] = useState(initialState);   
    const { loading, error, user } = useSelector((state) => state.signup);
    const dispatch = useDispatch();  
    const router = useRouter();
    useEffect(() => {
        if (user) {router.push("/dashboard");}
    }, [user, router]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({...prev, [name]: value,}));
    };
    const handleSubmit = (e) => {
        e.preventDefault(); 
        const {name, email, phone, password, confirmpassword, role} = formData; 
        if (!email && !phone) {
            alert("Email or Phone required");
            return;
        }
        if (password !== confirmpassword) {
            alert("Passwords do not match");
            return;
        }  
       dispatch( signupUser({ name, email, phone, password}));
    };

  return ( 
    <>
        <form className={styles.singupWrapper__loginForm} onSubmit={handleSubmit}>
            <div className={styles.singupWrapper__inputWrapper}>
                <label htmlFor="name">Name</label>     
                <input type="text" 
                value={formData.name}
                onChange={handleChange}
                id="name" 
                name="name" 
                required 
                autoComplete="Name" />
            </div>

            <div className={styles.singupWrapper__inputWrapper}>
                <label htmlFor="email">Email</label>     
                <input type="email" 
                 value={formData.email}
                onChange={handleChange}
                id="email" 
                name="email" 
                required 
                autoComplete="email" />
            </div>

            <div className={styles.singupWrapper__inputWrapper}>
                <label htmlFor="phone">Phone</label>     
                <input type="text" 
                 value={formData.phone}
                onChange={handleChange}
                id="phone" 
                name="phone" 
                required 
                autoComplete="phone" />
            </div>
           
            <div className={`${styles.singupWrapper__inputWrapper} ${styles.singupWrapper__passwordWrapper}`}>
                <label htmlFor="password">Password</label>   
                <input type="password"  
                 value={formData.password}
                onChange={handleChange}
                id="password" 
                name="password" 
                required 
                autoComplete="current-password" />                    
                <button type="button" 
                className={styles.singupWrapper__passwordToggle}>         
                    <span className={styles.singupWrapper__toggleIcon}></span>
                </button>           
            </div>

            <div className={`${styles.singupWrapper__inputWrapper} ${styles.singupWrapper__passwordWrapper}`}>
                <label htmlFor="confirmpassword">Confirm Password</label>   
                <input type="password"  
                value={formData.confirmpassword}
                onChange={handleChange}
                id="confirmpassword" 
                name="confirmpassword" 
                required  />                    
                <button type="button" className={styles.singupWrapper__passwordToggle}>         
                    <span className={styles.singupWrapper__toggleIcon}></span>
                </button>           
            </div>          
            <button type="submit" className={`${styles.singupWrapper__loginbtn} ${styles.singupWrapper__materialbtn}`} disabled={loading}> 
                {loading ? "Signing Up..." : "SIGN UP"}               
            </button>
            {error && (<p style={{ color: "red" }}> {error}</p>)}
        </form>       
    </>
  );
}
