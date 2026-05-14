"use client";

import LightGallery from "lightgallery/react";
import lgVideo from "lightgallery/plugins/video";

import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-video.css";

import videoData from "@/data/videoData";
import styles from "./videogallery.module.scss";

function VideoGallery() {
  return (
    <section className="container">
      <h1 className={styles.photogallery_heading}>Video Gallery</h1>

      <LightGallery
        speed={500}
        plugins={[lgVideo]}
        elementClassNames={styles.videogallerywrapper}
      >
        {videoData.map((video) => (
          <a
          key={video.id}
          className={styles.videogalleryitem}
          data-poster={video.poster}
          data-lg-size="1280-720"
          data-video={`{"source":[{"src":"${video.src}","type":"video/mp4"}],"attributes":{"controls":true}}`}
        >
          <img src={video.poster} alt="" width="100%" />
        </a>
        ))}
      </LightGallery>
    </section>
  );
}

export default VideoGallery;
