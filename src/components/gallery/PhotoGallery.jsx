"use client";
import { useState } from "react";
import LightGallery from "lightgallery/react";
import lgZoom from "lightgallery/plugins/zoom";
import lgThumbnail from "lightgallery/plugins/thumbnail";

import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";
import galleryData from "@/data/galleryData";
import styles from './photogallery.module.scss';

const PER_PAGE = 8;

function PhotoGallery() {

  const [page,setPage] = useState(1);
  const start = (page - 1) * PER_PAGE;
  const currentImages = galleryData.slice(start,start+PER_PAGE);

  const totalPages = Math.ceil(galleryData.length / PER_PAGE);

  return (

    <section className="container">
      <h1 className={styles.photogallery_heading}>Photo Gallery</h1>
        <LightGallery speed={500} 
        plugins={[lgZoom, lgThumbnail]} 
        elementClassNames={styles.photogallerywrapper}
         mobileSettings={{
    controls: true,
    showCloseIcon: true,
    download: false
  }}
        >
       
          {currentImages.map(img => (
            <a key={img.id} href={img.src} className={styles.photogalleryitem}>
              <img src={img.src}   
              data-src={img.src}
              data-lg-size="1600-1067" />
            </a>
          ))}
        
        </LightGallery>
      <div className={styles.gallerypagination}>
        {Array.from({length:totalPages},(_,i)=>(
          <button key={i} onClick={()=>setPage(i+1)}  
          className={`${page === i+1 ? styles.active : ''}`}>
            {i+1}
          </button>
        ))}
      </div>
    </section>
  )
}

export default PhotoGallery;
