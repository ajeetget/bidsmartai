import styles from './photogallery.module.scss';
import PhotoGallery from "@/components/gallery/PhotoGallery";


function PhotoGalleryPage(){
    return (
        <section className={styles.photogalleryWrapper}>
        <PhotoGallery />
        </section>
    )
}

export default PhotoGalleryPage;
