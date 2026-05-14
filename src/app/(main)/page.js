import Image from "next/image";
import styles from "./page.module.scss";
import Hero from "@/components/Hero/Hero";
import Marquee from "@/components/marquee/Marquee";
import HomeLeft from "@/components/homeleft/HomeLeft";
import HomeRight from "@/components/homeRight/HomeRight";
import HomeMiddle from "@/components/homeMiddle/HomeMiddle";

export default function Home() {
  return (
    <div className={styles.page}>      
        {/* <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        /> */}
      <Hero />
      <Marquee />
      <main className={styles.main}>     
        <div className="container">
          <div className={styles.main__govGrid}>
            <HomeLeft />
            <HomeMiddle />
            <HomeRight />
          </div>
        </div>         
      </main>
    </div>
  );
}
