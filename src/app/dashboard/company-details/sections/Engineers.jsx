import { useState, useEffect } from "react";
import styles from "../companyDetails.module.scss";
import SectionWrapper from "../components/SectionWrapper";
import Modal from "@/components/common/Modal";
import EngineersForm from "./forms/EngineersForm";
import { useDispatch, useSelector } from 'react-redux';
import { createEngineer } from "@/lib/store/features/engineerSlice";

const Engineers = () => {    
    const [isOpen, setIsOpen] = useState(false);
    const [mode, setMode] =  useState("add");   
    const [companyId, setCompanyId] =  useState("");   
    const { engineerData, loading, error } = useSelector((state) => state.engineer); 
    const dispatch = useDispatch();      
 
    useEffect(() => {   
        const id = localStorage.getItem("companyId");
        if (id) {
            setCompanyId(id);
            //dispatch(getDirector(id));
        }
    }, [dispatch]);

    const openModal = (type) => {
        setMode(type);
        setIsOpen(true);
    };

    const handleSubmit = async(data) => {         
        console.log("data ===", data);
        if(mode === "add"){           
          await  dispatch(createEngineer({companyId:companyId, formData:data}));      
        }  
        //setIsOpen(false);
    };

  return (
    <SectionWrapper title=" Company Engineers">
      <div className={styles.companyDetails_wrapper}>                
        <section className={styles.aboutcompany}>
            <div className={styles.aboutcompany__heading}>
                <h3>Engineers</h3>
                <div className={styles.aboutcompany__btnWrapper}>
                    <button className={styles.add} 
                        onClick={() => openModal("add")}>Add</button>
                    <button className={styles.edit}
                        onClick={() => openModal("edit")}>Edit</button>
                </div>
            </div>
            {engineerData ? 
            <ul className={styles.aboutcompany__companylists}>
                <li className={styles.aboutcompany__companylist}>
                    <div className={styles.aboutcompany__listlabel}>Name</div>
                    <div className={styles.aboutcompany__listdesc}>
                        {engineerData?.name || "N/A"}
                    </div>
                </li>
                <li className={styles.aboutcompany__companylist}>
                    <div className={styles.aboutcompany__listlabel}>Father Name</div>
                    <div className={styles.aboutcompany__listdesc}>
                         {engineerData?.fatherName || "N/A"}
                    </div>
                </li>
                <li className={styles.aboutcompany__companylist}>
                    <div className={styles.aboutcompany__listlabel}>Degree</div>
                    <div className={styles.aboutcompany__listdesc}>
                         {engineerData?.degree || "N/A"}
                    </div>
                </li>
                 <li className={styles.aboutcompany__companylist}>
                    <div className={styles.aboutcompany__listlabel}>Stream</div>
                    <div className={styles.aboutcompany__listdesc}>
                         {engineerData?.stream || "N/A"}
                    </div>
                </li>
                 <li className={styles.aboutcompany__companylist}>
                    <div className={styles.aboutcompany__listlabel}>Institute</div>
                    <div className={styles.aboutcompany__listdesc}>
                         {engineerData?.institute || "N/A"}
                    </div>
                </li>
                 <li className={styles.aboutcompany__companylist}>
                    <div className={styles.aboutcompany__listlabel}>Start Year</div>
                    <div className={styles.aboutcompany__listdesc}>
                         {engineerData?.startYear || "N/A"}
                    </div>
                </li>
                 <li className={styles.aboutcompany__companylist}>
                    <div className={styles.aboutcompany__listlabel}>End Year</div>
                    <div className={styles.aboutcompany__listdesc}>
                         {engineerData?.endYear || "N/A"}
                    </div>
                </li>
                 <li className={styles.aboutcompany__companylist}>
                    <div className={styles.aboutcompany__listlabel}>Grade</div>
                    <div className={styles.aboutcompany__listdesc}>
                         {engineerData?.grade || "N/A"}
                    </div>
                </li>
                 <li className={styles.aboutcompany__companylist}>
                    <div className={styles.aboutcompany__listlabel}>Experience Years</div>
                    <div className={styles.aboutcompany__listdesc}>
                         {engineerData?.experienceYears || "N/A"}
                    </div>
                </li>
                 <li className={styles.aboutcompany__companylist}>
                    <div className={styles.aboutcompany__listlabel}>Designation</div>
                    <div className={styles.aboutcompany__listdesc}>
                         {engineerData?.designation || "N/A"}
                    </div>
                </li>
                useDebugValue( <li className={styles.aboutcompany__companylist}>
                    <div className={styles.aboutcompany__listlabel}>Department</div>
                    <div className={styles.aboutcompany__listdesc}>
                         {engineerData?.department || "N/A"}
                    </div>
                </li>
                 <li className={styles.aboutcompany__companylist}>
                    <div className={styles.aboutcompany__listlabel}>Address</div>
                    <div className={styles.aboutcompany__listdesc}>
                         {engineerData?.address || "N/A"}
                    </div>
                </li>
                 <li className={styles.aboutcompany__companylist}>
                    <div className={styles.aboutcompany__listlabel}>Aadhar</div>
                    <div className={styles.aboutcompany__listdesc}>
                         {engineerData?.aadhar || "N/A"}
                    </div>
                </li>)
                <li className={styles.aboutcompany__companylist}>
                    <div className={styles.aboutcompany__listlabel}>PAN </div>
                    <div className={styles.aboutcompany__listdesc}>
                         {engineerData?.pan || "N/A"}
                    </div>
                </li>    
                <li className={styles.aboutcompany__companylist}>
                    <div className={styles.aboutcompany__listlabel}>UAN </div>
                    <div className={styles.aboutcompany__listdesc}>
                         {engineerData?.uan || "N/A"}
                    </div>
                </li>                    
            </ul>
            : <h3 style={{textAlign:"center", padding:"2.5rem 0"}}>No Data Found</h3> }
            {loading && 
            <div style={{textAlign:"center", padding:"1rem 0"}}>Loading...</div>}
        </section>
      </div>

     <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={mode === "add" ? "Add Engineers" : "Edit Engineers"}>
        <EngineersForm  
            mode={mode}
            loading={loading}
            error={error}  
            companyId={companyId}          
            defaultData={ mode === "edit" ? engineerData : null}
            onSubmit={handleSubmit} />
      </Modal>

    </SectionWrapper>
  );
};

export default Engineers;


