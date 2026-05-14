 "use client"
 import styles from "./homeLeft.module.scss";
 import { sidebarLeft } from "@/data/homeSidebarDara";

 const HomeLeft = ()=>{
    return(
        <aside className={styles.govLeft}>
            <ul className={styles.govLeft__govLeftMenu}>
                {sidebarLeft.map((item) => {
                    return  <li key={item.id} className={styles.govLeft__govLeftMenuItem}>{item.title}</li>
                })}     
            </ul>
        </aside>
    )
 }

 export default HomeLeft;

