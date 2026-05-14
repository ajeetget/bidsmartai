import styles from './registration.module.scss';
function RegistrationDocViewer({file}){
     const isPdf = file.endsWith(".pdf");
    return (
        <div className={styles.docviewerWrapper}>
            {isPdf ? (
                <iframe src={file}
                />
                ) : (
                <img
                src={file}
                alt="document"
                className="max-w-full"
                />
            )}

        </div>
    )
}

export default RegistrationDocViewer;
