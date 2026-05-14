import React, { useState, useEffect } from "react";
import styles from "../companyDetails.module.scss";
import SectionWrapper from "../components/SectionWrapper";
import Modal from "@/components/common/Modal";
import BidForm from "./forms/BidForm";
import { useDispatch, useSelector } from 'react-redux';
import { createBid } from "@/lib/store/features/bidSlice";  

const Bid = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [mode, setMode] =  useState("add");
    const { bidData, loading, error } = useSelector((state) => state.bid); 
    const dispatch = useDispatch();

    // useEffect(() => {
    //     const companyId = localStorage.getItem("companyId");
    //     if (companyId) {
    //         dispatch(getBid(companyId));
    //     }
    // }, [dispatch]);
    
    const openModal = (type) => {
        setMode(type);
        setIsOpen(true);
    };

    const handleSubmit = async (data) => {   
        const companyId = localStorage.getItem("companyId");     
        if(mode === "add"){           
            await dispatch(createBid({id:companyId, formData:data}));      
        }
        //setIsOpen(false);
    };

  return (
    <SectionWrapper title="Company Bid">
      <div className={styles.companyDetails_wrapper}>      
        <section className={styles.aboutcompany}>
            <div className={styles.aboutcompany__heading}>
                <h3>Company Bid</h3>
                <div className={styles.aboutcompany__btnWrapper}>
                    <button className={styles.add} 
                        onClick={() => openModal("add")} disabled={loading}>Add</button>
                    <button className={styles.edit}  
                        onClick={() => openModal("edit")}>Edit</button>
                </div>
            </div>
            {bidData && bidData.length > 0 ?  
                <div className={styles.listswrapper}>
                    {
                bidData.map((item) => (               
                    <ul className={styles.aboutcompany__companylists} key={item._id}>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}> 
                                Tender Title 
                            </div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.tenderTitle || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}> 
                                Bid Amount 
                            </div>
                            <div className={styles.aboutcompany__listdesc}>
                                {item.bidAmount || "N/A"}
                            </div>
                        </li>
                        <li className={styles.aboutcompany__companylist}>
                            <div className={styles.aboutcompany__listlabel}> Status </div>
                            <div className={styles.aboutcompany__listdesc}> 
                                {item.status || "N/A"}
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
        title={mode === "add" ? "Add  Bid" : "Edit Bid"}>
        <BidForm    
            mode={mode}
            loading ={loading}
            error = {error}
            defaultData={ mode === "edit" ? bidData : null}
            onSubmit={handleSubmit} />
      </Modal>
    </SectionWrapper>
  );
};

export default Bid;
