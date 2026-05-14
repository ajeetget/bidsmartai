import React, { useState, useEffect } from "react";
import styles from "../companyDetails.module.scss";
import SectionWrapper from "../components/SectionWrapper";
import Modal from "@/components/common/Modal";
import ExistingCommitmentForm from "./forms/ExistingCommitmentForm";
import { useDispatch, useSelector } from 'react-redux';
import { createExistingCommitment, getExistingCommitment } from "@/lib/store/features/existingCommitmentSlice";   


const ExistingCommitment = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [mode, setMode] =  useState("add");
    const { existingCommitmentData, loading, error } = useSelector((state) => state.existingCommitment); 
    const dispatch = useDispatch();

    useEffect(() => {
        const companyId = localStorage.getItem("companyId");
        if (companyId) {
            dispatch(getExistingCommitment(companyId));
        }
    }, [dispatch]);
    
    const openModal = (type) => {
        setMode(type);
        setIsOpen(true);
    };

    const handleSubmit = async (data) => { 
        const companyId = localStorage.getItem("companyId");       
        if(mode === "add"){           
            await  dispatch(createExistingCommitment({id:companyId, formData:data}));      
        }
        //setIsOpen(false);
    };

  return (
    <SectionWrapper title=" Company Equipment">
      <div className={styles.companyDetails_wrapper}>      
        <section className={styles.aboutcompany}>
            <div className={styles.aboutcompany__heading}>
                <h3>Existing Commitment</h3>
                <div className={styles.aboutcompany__btnWrapper}>
                    <button className={styles.add} 
                        onClick={() => openModal("add")} disabled={loading}>Add</button>
                    <button className={styles.edit} onClick={() => openModal("edit")}> Edit </button>
                </div>
            </div>
            {existingCommitmentData && existingCommitmentData.length > 0 ?  
                <div className={styles.listswrapper}>
                    {
                existingCommitmentData.map((item) => (               
                    <ul className={styles.aboutcompany__companylists} key={item._id}>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}> Project Name </div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.projectName || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}> Remaining Work Value </div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.remainingWorkValue || "N/A"}
                            </div>
                        </li>       
                        
                    </ul>
                ))   
                }
                </div>   
            : <h3 style={{textAlign:"center", padding:"2.5rem 0"}}>No Data Found</h3>}
        </section>            
      </div>
       <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={mode === "add" ? "Add Existing Commitment" : "Edit Existing Commitment"}>
        <ExistingCommitmentForm    
            mode={mode}
            loading ={loading}
            error = {error}
            defaultData={ mode === "edit" ? existingCommitmentData : null}
            onSubmit={handleSubmit} />
      </Modal>
    </SectionWrapper>
  );
};

export default ExistingCommitment;
