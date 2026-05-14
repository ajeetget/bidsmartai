import React, { useState, useEffect } from "react";
import styles from "../companyDetails.module.scss";
import SectionWrapper from "../components/SectionWrapper";
import Modal from "@/components/common/Modal";
import CompanyDirectorForm from "./forms/CompanyDirectorForm";
import { useDispatch, useSelector } from 'react-redux';
import { createDirector, getDirector, updateDirector } from "@/lib/store/features/directorSlice";   


const CompanyDirector = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [companyId, setCompanyId] = useState("");
     const [directorId, setDirectorId] = useState("");
    const [mode, setMode] =  useState("add");
    const { directorData, loading, error } = useSelector((state) => state.director); 
    const dispatch = useDispatch();
    console.log("directorData screen ====", directorData);  
     console.log("directorData error ====", error);  
    useEffect(() => {   
        const id = localStorage.getItem("companyId");
        if (id) {
            setCompanyId(id);
            dispatch(getDirector(companyId,directorId));
        }
    }, [dispatch]);
    
    const openModal = (type, id) => {
        if(type === "edit"){ setDirectorId(id)} 
        setMode(type);
        setIsOpen(true);
    };

    const handleSubmit = async (data) => { 
        console.log("mode ===", mode, data);
        if(mode === "add"){           
            await  dispatch(createDirector({id:companyId, formData:data}));      
        }
        if(mode === "edit"){           
            await  dispatch(updateDirector({id:directorId, formData:data}));      
        }
        //setIsOpen(false);
    };

  return (
    <SectionWrapper title=" Company Director">
      <div className={styles.companyDetails_wrapper}>      
        <section className={styles.aboutcompany}>
            <div className={styles.aboutcompany__heading}>
                <h3>Company Director</h3>
                <div className={styles.aboutcompany__btnWrapper}>
                    <button className={styles.add} 
                        onClick={() => openModal("add", "")} disabled={loading}>Add</button>
                </div>
            </div>
            {directorData && directorData.length > 0 ?  
                <div className={styles.listswrapper}>
                    {
                directorData.map((item) => (   
                    <div key={item._id}>
                         <button className={styles.edit}  onClick={() => openModal("edit", item._id)}> Edit </button>  
                            
                    <ul className={styles.aboutcompany__companylists} >
                        
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>Name of Director</div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.name || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>Father/Spouse Name</div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.fatherOrSpouseName || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>DOB</div>
                            <div className={styles.aboutcompany__listdesc}> 
                                {item.dateOfBirth || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>Designation </div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.designation || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>Address </div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.address || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>DIN </div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.din || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>PAN </div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.pan || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}>Aadhar </div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.aadhar || "N/A"}
                            </div>
                        </li>                        
                    </ul>
                    </div> 
                ))   
                }
                </div>   
            : <h3 style={{textAlign:"center", padding:"2.5rem 0"}}>No Data Found</h3>}
              {loading && 
              <h3 style={{textAlign:"center", padding:"1rem 0"}}> Loading... </h3>}
        </section>            
      </div>
       <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={mode === "add" ? "Add  Company Director" : "Edit Company Director"}>
        <CompanyDirectorForm  
            mode={mode}
            loading ={loading}
            error = {error}
            companyId={companyId}           
            defaultData={ mode === "edit" ? directorData?.find(
            item => item._id === directorId) : null}
            onSubmit={handleSubmit} />
      </Modal>
    </SectionWrapper>
  );
};

export default CompanyDirector;
