import "../../styles/globals.scss"
import DashboardHeader from "@/components/dashboard/header/DashboardHeader";

export const metadata = {
  title: "Login",
  description: "Bid App",
};

export default function DashboardLayout({ children }) {
  return (    
      <>  
         <DashboardHeader />
        <div className="container">         
            {children}   
        </div>               
      </>  
  );
}
