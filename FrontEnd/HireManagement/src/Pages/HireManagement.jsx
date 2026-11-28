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
      <h1>Create new hire</h1>
      <h4>Select an existing order line to create the hire record</h4>
   
    <HireDetailsAccordion orderLineId={selectedHireLine} />
      <br></br>
   
    </div>
     
  );
 
}