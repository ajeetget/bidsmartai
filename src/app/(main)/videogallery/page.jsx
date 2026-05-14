import styles from './videogallery.module.scss';
import VideoGallery from '@/components/gallery/VideoGallery';

function VideoGalleryPage(){
    return (        
        <section className={styles.photogalleryWrapper}>
            <VideoGallery />
        </section>
    )
}

export default VideoGalleryPage;
