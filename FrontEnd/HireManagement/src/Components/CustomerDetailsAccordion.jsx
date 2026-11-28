import { useState, useEffect } from "react";

export default function CustomerDetailsAccordion({ orderLineId}) {
  const [isOpen, setIsOpen] = useState(false);
  const [customer, setCustomer] = useState (null);

  /* Request customer data from flask */
  
  useEffect(() => {
    if (orderLineId) {
        fetch(`http://127.0.0.1:5000/selectedCustomer/${orderLineId}`)
       
            .then(res => res.json())
           .then(data => {

    setCustomer(data);
});
    }
}, [orderLineId]);
/* Request customer data from flask */  


  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "▼ Customer Details" : "► Customer details"}
      </button>
      {isOpen && customer && (
    <div>
        <p>Name: {customer.customerRecord[0].custName}</p>
        <p>Phone: {customer.customerRecord[0].custPhone}</p>
        <p>Email: {customer.customerRecord[0].custEmail}</p>
      
    </div>
    
)}
    
    </div>
  );

}






  