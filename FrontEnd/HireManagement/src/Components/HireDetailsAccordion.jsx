import { useState, useEffect } from "react";
import OpenHireLinesDropdown from "./OpenHireLinesDropdown";
import HireStatusDropdown from "./HireStatusDropdown";
import HireJSONRecord from "./HireJSONRecord";
import AddHireTransactionAccordion from "./AddHireTransactionAccordion";
import NewHireTransactionAccordion from "./NewHireTransactionAccordion";



export default function HireDetailsAccordion({ orderLineId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hireName, setHireName] = useState("");
  const [hireDate, setHireDate] = useState("");
  const [plannedReturnDate, setPlannedReturnDate] = useState("");
  const [selectedOrderLine, setSelectedOrderLine] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [hireTableId, setHireTableId] = useState("")

    console.log("HireDetailsAccordion hireTableId:", hireTableId);
  
  


  /* Request order data from flask for dropdown */
  useEffect(() => {
    if (orderLineId) {
      fetch(`http://127.0.0.1:5000/openHireRecord/${hireRecod}`)


        .then(res => res.json())
        .then(data => {

          setOrder(data);
          
        });
    }
  }, [orderLineId]);


  /* Request hire data from flask */

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "▼ Create hire record" : "► Create hire record"}
      </button>
      {isOpen &&  (
        <div>
          <div>
            <OpenHireLinesDropdown
                value={selectedOrderLine}
                onChange={e => setSelectedOrderLine(e.target.value)}
            />
          </div>
          <div>  
            <HireStatusDropdown
              value={selectedStatus}
              onChange={event => setSelectedStatus(event.target.value)}
            />
          </div>
          <div>
            <label htmlFor="hireName">Hire name:</label>
            <input
              id="hireName"
              name="hireName"
              type="text"
              autoComplete="name"
              placeholder="Enter hire name"
              value={hireName}
              onChange={(event) => setHireName(event.target.value)}
            />
          </div>
          <div>
            <label htmlFor="hireDate">Hire date:</label>
            <input
              id="hireDate"
              name="hireDate"
              type="date"
              autoComplete="date"
              value={hireDate}
              onChange={(event) => setHireDate(event.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="plannedReturnDate">Planned return date:</label>
            <input
              id="Date"
              name="plannedReturnDate"
              type="date"
              autoComplete="date"
              value={plannedReturnDate}
              onChange={(event) => setPlannedReturnDate(event.target.value)}
              required
            />
          </div>
          <div>
                {/*<NewHireTransactionAccordion hireTableId={hireTableId} />*/}
                <AddHireTransactionAccordion/>
          </div>
          
        </div>
      )}
     
    
      <HireJSONRecord
        selectedOrderLine={selectedOrderLine}
        selectedStatus={selectedStatus}
        hireName={hireName}
        hireDate={hireDate}
        plannedReturnDate={plannedReturnDate}
        onHireCreated={setHireTableId}
      />
      
    </div>

  );
}
   

