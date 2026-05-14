"use client";
import React, {useState, useEffect} from 'react';
import { FaPhone, FaEnvelope} from "react-icons/fa";
import styles from "./header.module.scss";

const TopStrip = () => {
    const [date, setDate] = useState();
    useEffect(() => {
       let x = new Date().toLocaleDateString();
       setDate(x);
    }, [])

    return(
        <section className={styles.topStrip}>
            <div className="container">
                <div className={styles.topStrip__topFlex}>
                    <div className={styles.topStrip__contact}>
                    <FaPhone /> +91 9876543210 <span> | </span> <FaEnvelope /> support@bidsmartai.com
                    </div>
                    <div className={styles.topStrip__date}>
                        {date}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default TopStrip;
