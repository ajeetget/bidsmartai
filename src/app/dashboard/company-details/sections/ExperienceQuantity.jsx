import React, { useState, useEffect } from "react";
import styles from "../companyDetails.module.scss";
import SectionWrapper from "../components/SectionWrapper";
import Modal from "@/components/common/Modal";
import ExperienceQuantityForm from "./forms/ExperienceQuantityForm";
import { useDispatch, useSelector } from 'react-redux';
import { createDirector, getDirector } from "@/lib/store/features/directorSlice";   
import { createExperienceQuantity, getExperienceQuantity } from "@/lib/store/features/experienceQuantitySlice";


const ExperienceQuantity = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [mode, setMode] =  useState("add");
    const { companyData} = useSelector((state) => state.company); 
    const { experienceQuantityData, loading, error } = useSelector((state) => state.experienceQuantity); 
    const dispatch = useDispatch();   

    useEffect(() => {
        const companyId = localStorage.getItem("companyId");
        if (companyId) {
            dispatch(getExperienceQuantity(companyId));
        }
    }, [companyData, dispatch]);
    
    const openModal = (type) => {
        setMode(type);
        setIsOpen(true);
    };

    const handleSubmit = async (data) => { 
        const companyId = localStorage.getItem("companyId");       
        if(mode === "add"){           
            await  dispatch(createExperienceQuantity({id:companyId, formData:data}));      
        }
        //setIsOpen(false);
    };

  return (
    <SectionWrapper title=" Company Equipment">
      <div className={styles.companyDetails_wrapper}>      
        <section className={styles.aboutcompany}>
            <div className={styles.aboutcompany__heading}>
                <h3>Experience Quantity</h3>
                <div className={styles.aboutcompany__btnWrapper}>
                    <button className={styles.add} 
                        onClick={() => openModal("add")} disabled={loading}>Add</button>
                    <button className={styles.edit}  
                        onClick={() => openModal("edit")}>Edit</button>
                </div>
            </div>
            {experienceQuantityData && experienceQuantityData.length > 0 ?  
                <div className={styles.listswrapper}>
                    {
                experienceQuantityData.map((item) => (               
                    <ul className={styles.aboutcompany__companylists} key={item._id}>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}> Project Name  </div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.projectName || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}> Quantity Executed </div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.quantityExecuted || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>Unit</div>
                            <div className={styles.aboutcompany__listdesc}> 
                                {item.unit || "N/A"}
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
        title={mode === "add" ? "Add Experience Quantity" : "Edit Experience Quantity"}>
        <ExperienceQuantityForm    
            mode={mode}
            loading ={loading}
            error = {error}
            defaultData={ mode === "edit" ? experienceQuantityData : null}
            onSubmit={handleSubmit} />
      </Modal>
    </SectionWrapper>
  );
};

export default ExperienceQuantity;

