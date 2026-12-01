import { useState } from "react";
import OpenHireLinesDropdown from "../Components/OpenHireLinesDropdown"; 
import CustomerDetailsAccordion from "../Components/CustomerDetailsAccordion";
import ResourceDetailsAccordion from "../Components/ResourceDetailsAccordion";
import HireDetailsAccordion from "../Components/HireDetailsAccordion";
import DamageDetailsAccordion from "../Components/DamageDetailsAccordion";
import ResourceAdditionsAccordion from "../Components/ResourcesAdditionsAccordion";

export default function HireManagement() {

  
const [selectedHireLine, setSelectedHireLine] = useState("");

  
  return (
    <div>
      <h1>Create Hire records</h1>
      
   
    <HireDetailsAccordion orderLineId={selectedHireLine} />
      <br></br>
   
    </div>
     
  );
 
}