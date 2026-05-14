import React, { useState, useEffect } from "react";
import styles from "../companyDetails.module.scss";
import SectionWrapper from "../components/SectionWrapper";
import Modal from "@/components/common/Modal";
import AuditForm from "./forms/AuditForm";
import { useDispatch, useSelector } from 'react-redux';
import { createAudit, getAudit } from "@/lib/store/features/auditSlice";   


const Audit = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [mode, setMode] =  useState("add");    
    const { auditData, loading, error } = useSelector((state) => state.audit); 
    const dispatch = useDispatch();

    console.log("auditData page ====", auditData);
    
    useEffect(() => {
        const companyId = localStorage.getItem("companyId");
        if (companyId) {
            dispatch(getAudit(companyId));
        }
    }, [dispatch]);
    
    const openModal = (type) => {
        setMode(type);
        setIsOpen(true);
    };

    const handleSubmit = async (data) => {        
         const companyId = localStorage.getItem("companyId");
        if(mode === "add"){           
            await  dispatch(createAudit({id:companyId, formData:data}));      
        }
        //setIsOpen(false);
    };

  return (
    <SectionWrapper title=" Company Equipment">
      <div className={styles.companyDetails_wrapper}>      
        <section className={styles.aboutcompany}>
            <div className={styles.aboutcompany__heading}>
                <h3>Company Audit</h3>
                <div className={styles.aboutcompany__btnWrapper}>
                    <button className={styles.add} 
                        onClick={() => openModal("add")} disabled={loading}>Add</button>
                    <button className={styles.edit}  
                        onClick={() => openModal("edit")}>Edit</button>
                </div>
            </div>           
             {auditData && auditData.length > 0 ?  
                <div className={styles.listswrapper}>
                    {
                auditData.map((item) => (                              
                <ul className={styles.aboutcompany__companylists} key={item._id}>
                    <li className={styles.aboutcompany__companylist}>
                        <div className={styles.aboutcompany__listlabel}> Financial Year </div>
                        <div className={styles.aboutcompany__listdesc}>
                            {item.financialYear || "N/A"}
                        </div>
                    </li>
                    <li className={styles.aboutcompany__companylist}>
                        <div className={styles.aboutcompany__listlabel}> Auditor Name </div>
                        <div className={styles.aboutcompany__listdesc}>
                            {item.auditorName || "N/A"}
                        </div>
                    </li>
                    <li className={styles.aboutcompany__companylist}>
                        <div className={styles.aboutcompany__listlabel}>Turnover</div>
                        <div className={styles.aboutcompany__listdesc}> 
                            {item.turnover || "N/A"}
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
        title={mode === "add" ? "Add  Audit" : "Edit Audit"}>
        <AuditForm    
            mode={mode}
            loading ={loading}
            error = {error}
            defaultData={ mode === "edit" ? auditData : null}
            onSubmit={handleSubmit} />
      </Modal>
    </SectionWrapper>
  );
};

export default Audit;

