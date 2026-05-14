"use client"
import React, { useState, useRef, useEffect} from 'react';
import Link from 'next/link';
import TopStrip from './TopStrip';
import styles from "./header.module.scss";
import { FaBars,FaTimes, FaChevronDown,FaChevronUp} from "react-icons/fa";
import { navData } from '@/data/navData';
import { useRouter } from "next/navigation";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const[loginToken, setLoginToken] = useState(null);
    const navRef = useRef(null);
    const router = useRouter();

    const toggleDropdown = (menu) => {
        setActiveDropdown(activeDropdown === menu ? null : menu);
    };  

    useEffect(() => {
        const token = localStorage.getItem("token");
         if (token) { setLoginToken(token); }       
    }, []);   

    useEffect(() => {
        const handleClickOutside = (event) => {
        if (navRef.current && !navRef.current.contains(event.target)) {
            setActiveDropdown(null);
            setMenuOpen(false);
        }
    };

    document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("companyId");
        setLoginToken(null);  
        router.push("/");
    };
    
    return(
    <>
    <TopStrip />       

    <header className={styles.navbar}>
        <div className="container">  
            <div className={styles.navbar__navFlex}>
                <div className={styles.navbar__logo}>
                    <Link href="/">
                    <img src="assets/images/bidsmartai_logo.png" alt="bidsmartai" /> 
                    </Link>                                               
                </div>

                <div
                className={styles.navbar__hamburger}
                onClick={() => setMenuOpen(!menuOpen)}
                >
                {menuOpen ? <FaTimes /> : <FaBars />}
                </div>             
                <nav className={`${styles.navbar__menu} ${menuOpen ? styles.navbar__menuActive : ""}`}>
                    <ul className={styles.navbar__list} ref={navRef}>
                        {navData.map((item) => {   
                        if (item.title === "Dashboard" && !loginToken) {
                            return null;
                        }
                        return (
                            <li key={item.id} className={styles.navbar__item}>
                                {item.children ? (
                                    <>
                                        <button onClick={() => toggleDropdown(item.id)}>
                                            {item.title}
                                            {activeDropdown === item.id 
                                                ? <FaChevronUp /> 
                                                : <FaChevronDown />}
                                        </button>

                                        {activeDropdown === item.id && (
                                            <ul className={styles.navbar__dropdown}>
                                                {item.children.map((child, index) => (
                                                    <li key={index}>
                                                        <Link href={child.link}>
                                                            {child.title}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </>
                                ) : (
                                    <>                                      
                                    {item.title === "Login" ? (
                                        loginToken ? (
                                            <button onClick={handleLogout}>
                                                Logout
                                            </button>
                                        ) : (
                                            <Link href={item.link}>
                                                Login
                                            </Link>
                                        )
                                    ) : (
                                    <Link
                                        href={item.link}
                                        onClick={() => setActiveDropdown(null)}
                                    >
                                        {item.title}
                                    </Link>
                                    )}
                                    </>
                                )}
                            </li>
                        );
                        })}                      
                    </ul>
                </nav>

                <div className={styles.navbar__logo2}>
                    <Link href="/">
                        <img src="assets/images/logo2.jpg" alt="new hope" />      
                        <p>NHAASCPL</p>
                    </Link>
                        
                </div>
            </div> 
        </div>
    </header>       
    </>
    )

}

export default Header;
