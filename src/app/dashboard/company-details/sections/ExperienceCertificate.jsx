import React, { useState, useEffect } from "react";
import styles from "../companyDetails.module.scss";
import SectionWrapper from "../components/SectionWrapper";
import Modal from "@/components/common/Modal";
import ExperienceCertificateForm from "./forms/ExperienceCertificateForm";
import { useDispatch, useSelector } from 'react-redux';
import { createExperinceCertificate } from "@/lib/store/features/experienceCertificateSlice"; 


const ExperienceCertificate = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [mode, setMode] =  useState("add");  
    const { experienceCertificateData, loading, error } = useSelector((state) => state.certificate); 
    const dispatch = useDispatch();

    // useEffect(() => {     
    //     const companyId = localStorage.getItem("companyId");
    //     if (companyId) {
    //         dispatch(getDirector(companyId));
    //     }
    // }, [dispatch]);
    
    const openModal = (type) => {
        setMode(type);
        setIsOpen(true);
    };

    const handleSubmit = async (data) => {  
        const companyId = localStorage.getItem("companyId");      
        if(mode === "add"){           
            await  dispatch(createExperinceCertificate({id:companyId, formData:data}));      
        }
        //setIsOpen(false);
    };

  return (
    <SectionWrapper title="Experience Certificate">
      <div className={styles.companyDetails_wrapper}>      
        <section className={styles.aboutcompany}>
            <div className={styles.aboutcompany__heading}>
                <h3>Experience Certificate</h3>
                <div className={styles.aboutcompany__btnWrapper}>
                    <button className={styles.add} 
                        onClick={() => openModal("add")} disabled={loading}>Add</button>
                    <button className={styles.edit} onClick={() => openModal("edit")}>Edit</button>
                </div>
            </div>
            {experienceCertificateData && experienceCertificateData.length > 0 ?  
                <div className={styles.listswrapper}>
                    {
                experienceCertificateData.map((item) => (               
                    <ul className={styles.aboutcompany__companylists} key={item._id}>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>Project Name </div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.projectName || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>Client Name</div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.clientName || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>Project Value</div>
                            <div className={styles.aboutcompany__listdesc}> 
                                {item.projectValue || "N/A"}
                            </div>
                        </li>                        
                    </ul>
                ))   
                }
                </div>   
            : <h3 style={{textAlign:"center", padding:"2.5rem 0"}}>No Data Found</h3>}
            {loading && <h3 style={{textAlign:"center", padding:"1rem 0"}}>Loading...</h3>}
        </section>            
      </div>
       <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={mode === "add" ? "Add Experience Certificate" : "Edit Experience Certificate"}>
        <ExperienceCertificateForm    
            mode={mode}
            loading ={loading}
            error = {error}
            defaultData={ mode === "edit" ? experienceCertificateData : null}
            onSubmit={handleSubmit} />
      </Modal>
    </SectionWrapper>
  );
};

export default ExperienceCertificate;
