import { useState } from "react";


import HireDetailsAccordion from "../Components/HireDetailsAccordion";

export default function HireManagement() {

  
const [orderLineTableId, setOrderLineTableId] = useState("");

  
  return (
    <div>
      <h1>Create Hire records</h1>
      
      <HireDetailsAccordion
        orderLineTableId={orderLineTableId}
        onOrderLineTableIdChange={setOrderLineTableId}
      />
      <br></br>
   
    </div>
     
  );
 
}