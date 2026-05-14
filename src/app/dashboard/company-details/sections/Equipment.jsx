import React, { useState, useEffect } from "react";
import styles from "../companyDetails.module.scss";
import SectionWrapper from "../components/SectionWrapper";
import Modal from "@/components/common/Modal";
import EquipmentForm from "./forms/EquipmentForm";
import { useDispatch, useSelector } from 'react-redux';
import { createEquipment, getEquipment } from "@/lib/store/features/equipmentSlice";   


const Equipment = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [mode, setMode] =  useState("add");
    const { equipmentData, loading, error } = useSelector((state) => state.equipment); 
    const dispatch = useDispatch();


    useEffect(() => {
       const companyId = localStorage.getItem("companyId");  
        if (companyId) {
            dispatch(getEquipment(companyId));
        }
    }, [dispatch]);
    
    const openModal = (type) => {
        setMode(type);
        setIsOpen(true);
    };

    const handleSubmit = async (data) => {   
        const companyId = localStorage.getItem("companyId");     
        if(mode === "add"){           
            await  dispatch(createEquipment({id:companyId, formData:data}));      
        }
        //setIsOpen(false);
    };

  return (
    <SectionWrapper title=" Company Equipment">
      <div className={styles.companyDetails_wrapper}>      
        <section className={styles.aboutcompany}>
            <div className={styles.aboutcompany__heading}>
                <h3>Company Equipment</h3>
                <div className={styles.aboutcompany__btnWrapper}>
                    <button className={styles.add} 
                        onClick={() => openModal("add")} disabled={loading}>Add</button>
                    <button className={styles.edit}  disabled={!equipmentData || Object.keys(equipmentData).length === 0}
                        onClick={() => openModal("edit")}>Edit</button>
                </div>
            </div>
             {equipmentData && equipmentData.length > 0 ?  
                <div className={styles.listswrapper}>
                {
                    equipmentData.map((item) => (            
                    <ul className={styles.aboutcompany__companylists} key={item._id}>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>Equipment Name </div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.toolName || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>Model</div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.model || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>Quantity</div>
                            <div className={styles.aboutcompany__listdesc}> 
                                {item.quantity || "N/A"}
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
        title={mode === "add" ? "Add  Company Director" : "Edit Company Director"}>
        <EquipmentForm    
            mode={mode}
            loading ={loading}
            error = {error}
            defaultData={ mode === "edit" ? equipmentData : null}
            onSubmit={handleSubmit} />
      </Modal>
    </SectionWrapper>
  );
};

export default Equipment;

