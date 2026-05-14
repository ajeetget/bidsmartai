import React, { useState, useEffect } from "react";
import styles from "../companyDetails.module.scss";
import SectionWrapper from "../components/SectionWrapper";
import Modal from "@/components/common/Modal";
import RegistrationForm from "./forms/RegistrationForm";
import { useDispatch, useSelector } from 'react-redux';
import { createRegistration } from "@/lib/store/features/registrationSlice";   


const Registration = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [mode, setMode] =  useState("add");
    const { companyData} = useSelector((state) => state.company); 
    const { registrationData, loading, error } = useSelector((state) => state.registration); 
    const dispatch = useDispatch();

    //   useEffect(() => {
    //     const companyId = localStorage.getItem("companyId");
    //     if (companyId) {
    //         dispatch(getDirector(companyId));
    //     }
    // }, [dispatch]);
    
    const openModal = (type) => {
        setMode(type);
        setIsOpen(true);
    };
    const convertDateFormat = (dateStr) => {
        if (!dateStr) return "";
        const [dd, mm, yyyy] = dateStr.split("-");
        return `${yyyy}-${mm}-${dd}`;
    };

    const handleSubmit = async (data) => {  
        const companyId = localStorage.getItem("companyId"); 
        const formattedDate = convertDateFormat(data.validUpto);
        const updatedData = { ...data, validUpto: formattedDate };
        console.log('updated Data ===', updatedData);
        if(mode === "add"){           
            await  dispatch(createRegistration({id:companyId, formData:updatedData}));      
        }
        //setIsOpen(false);
    };

  return (
    <SectionWrapper title=" Company Equipment">
      <div className={styles.companyDetails_wrapper}>      
        <section className={styles.aboutcompany}>
            <div className={styles.aboutcompany__heading}>
                <h3>Company Registration</h3>
                <div className={styles.aboutcompany__btnWrapper}>
                    <button className={styles.add} 
                        onClick={() => openModal("add")} disabled={loading}>Add</button>
                    <button className={styles.edit} onClick={() => openModal("edit")}> Edit </button>
                </div>
            </div>
            {registrationData && registrationData.length > 0 ?  
                <div className={styles.listswrapper}>
                    {
                registrationData.map((item) => (               
                    <ul className={styles.aboutcompany__companylists} key={item._id}>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}> Registration Type</div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.registrationType || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>Registration Number</div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.registrationNumber || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>Valid Upto</div>
                            <div className={styles.aboutcompany__listdesc}> 
                                {item.validUpto || "N/A"}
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
        title={mode === "add" ? "Add  Registration" : "Edit Registration"}>
        <RegistrationForm    
            mode={mode}
            loading ={loading}
            error = {error}
            defaultData={ mode === "edit" ? registrationData : null}
            onSubmit={handleSubmit} />
      </Modal>
    </SectionWrapper>
  );
};

export default Registration;
