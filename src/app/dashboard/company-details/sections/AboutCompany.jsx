"use client";
import React, { useState, useEffect } from "react";
import styles from "../companyDetails.module.scss";
import SectionWrapper from "../components/SectionWrapper";
import Modal from "@/components/common/Modal";
import AboutCompanyForm from "./forms/AboutCompanyForm";
import { useDispatch, useSelector } from 'react-redux';
import {createCompany, getCompany, updateCompany} from "@/lib/store/features/companySlice";

const AboutCompany = () => {
    const dispatch = useDispatch();
    const [isOpen, setIsOpen] = useState(false);
    const [mode, setMode] =  useState("add");  
    const { companyData, loading, error } = useSelector((state) => state.company); 
    console.log("companyData in about", companyData);
    
    const openModal = (type) => {
        setMode(type);
        setIsOpen(true);
    };

    useEffect(() => {
        const companyId = localStorage.getItem("companyId");       
        if (companyId && !companyData) {
            dispatch(getCompany(companyId));
        }
    }, [dispatch]);

    const handleSubmit = async (data) => {
        if(mode === "add"){           
             await  dispatch(createCompany(data));      
        }
        if(mode === "edit"){
             await  dispatch(updateCompany(data));        
        }       
       //setIsOpen(false);
    };

  return (
    <SectionWrapper title="About Company">
        <div className={styles.companyDetails_wrapper}>
            {/* <h1>Company Details</h1> */}
            <section className={styles.aboutcompany}>
                <div className={styles.aboutcompany__heading}>
                    <h3>About Company</h3>
                    <div className={styles.aboutcompany__btnWrapper}>
                        <button 
                        className={styles.add} 
                        onClick={() => openModal("add")}>Add</button>
                        <button 
                        className={styles.edit}
                        onClick={() => openModal("edit")}>Edit</button>
                    </div>
                </div>

                {companyData ?                 
                <ul className={styles.aboutcompany__companylists}>
                    <li className={styles.aboutcompany__companylist}>
                        <div className={styles.aboutcompany__listlabel}>Name of Company</div>
                        <div className={styles.aboutcompany__listdesc}>
                            {companyData?.name || "N/A"}
                        </div>
                    </li>
                    <li className={styles.aboutcompany__companylist}>
                        <div className={styles.aboutcompany__listlabel}>Email</div>
                        <div className={styles.aboutcompany__listdesc}>
                            {companyData?.email || "N/A"}
                        </div>
                    </li>
                    <li className={styles.aboutcompany__companylist}>
                        <div className={styles.aboutcompany__listlabel}>Regd. Address</div>
                        <div className={styles.aboutcompany__listdesc}>
                            {companyData?.registeredAddress || "N/A"}
                        </div>
                    </li>
                    <li className={styles.aboutcompany__companylist}>
                        <div className={styles.aboutcompany__listlabel}>Corporate Address</div>
                        <div className={styles.aboutcompany__listdesc}>
                            {companyData?.corporateAddress || "N/A"} 
                        </div>
                    </li>
                    <li className={styles.aboutcompany__companylist}>
                        <div className={styles.aboutcompany__listlabel}>CIN</div>
                        <div className={styles.aboutcompany__listdesc}>
                            {companyData?.cin || "N/A"}
                        </div>
                    </li>
                    <li className={styles.aboutcompany__companylist}>
                        <div className={styles.aboutcompany__listlabel}>GSTIN</div>
                        <div className={styles.aboutcompany__listdesc}>
                            {companyData?.gstin || "N/A"}
                        </div>
                    </li>
                    <li className={styles.aboutcompany__companylist}>
                        <div className={styles.aboutcompany__listlabel}>PAN/Aadhar</div>
                        <div className={styles.aboutcompany__listdesc}>
                            {companyData?.pan || "N/A"}
                        </div>
                    </li>
                    <li className={styles.aboutcompany__companylist}>
                        <div className={styles.aboutcompany__listlabel}>EPF</div>
                        <div >
                            {companyData?.epf || "N/A"}
                        </div>
                    </li>
                    <li className={styles.aboutcompany__companylist}>
                        <div className={styles.aboutcompany__listlabel}>ESIC</div>
                        <div className={styles.aboutcompany__listdesc}>
                            {companyData?.esic || "N/A"}
                        </div>
                    </li>
                    <li className={styles.aboutcompany__companylist}>
                        <div className={styles.aboutcompany__listlabel}>Profile Completion</div>
                        <div className={styles.aboutcompany__listdesc}>
                            {companyData?.profileCompletion || "N/A"}
                        </div>
                    </li>
                    <li className={styles.aboutcompany__companylist}>
                        <div className={styles.aboutcompany__listlabel}>Profile Status</div>
                        <div className={styles.aboutcompany__listdesc}>
                            {companyData?.profileStatus || "N/A"}
                        </div>
                    </li>
                </ul>
                : <h3 style={{textAlign:"center", padding:"2.5rem 0"}}>No Data Found</h3>}
            </section>            
        </div>

         {/* Modal */}

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={mode === "add" ? "Add About Company" : "Edit About Company"}>
        <AboutCompanyForm  
            mode={mode}
            loading={loading}
            error={error}
            defaultData={ mode === "edit" ? companyData : null}
            onSubmit={handleSubmit} />
      </Modal>
    </SectionWrapper>
  );
};

export default AboutCompany;
