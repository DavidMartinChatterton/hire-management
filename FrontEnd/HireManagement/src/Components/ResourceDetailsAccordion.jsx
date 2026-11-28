import { useState, useEffect } from "react";

export default function ResourceDetailsAccordion({orderLineId}) {
  const [isOpen, setIsOpen] = useState(false);
  const [resource, setResource] = useState(null);

  /* Request resource data from flask */
  
  useEffect(() => {
    if (orderLineId) {
        fetch(`http://127.0.0.1:5000/selectedResource/${orderLineId}`)
       
       
            .then(res => res.json())
           .then(data => {

    setResource(data);
});
    }
}, [orderLineId]);
/* Request resource data from flask */  


  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "▼ Resource Details" : "► Resource details"}
      </button>
      {isOpen && resource && (
      <div>
        <p>Code: {resource.resourceRecord[0].resourceCode}</p>
        <p>Name: {resource.resourceRecord[0].resourceDescription}</p>
        <p>Type: {resource.resourceRecord[0].resourceTypeName}</p>
      </div>
      )}
     
    </div>
  );}