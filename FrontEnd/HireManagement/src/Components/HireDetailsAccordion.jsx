import { useState, useEffect } from "react";
import OpenHireRecordsDropdown from "./OpenOrderLineHireRecordsDropdown";
import HireStatusDropdown from "./HireStatusDropdown";
import HireJSONRecord from "./HireJSONRecord";
import AddHireTransactionAccordion from "./AddHireTransactionAccordion";

export default function HireDetailsAccordion({ orderLineId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hireName, setHireName] = useState("");
  const [hireDate, setHireDate] = useState("");
  const [plannedReturnDate, setPlannedReturnDate] = useState("");
  const [selectedOrderLine, setSelectedOrderLine] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [hireTableId, setHireTableId] = useState("")
  /* Handler for record prop from order line dropdown start --> */




  const handleRecordSelected = (record) => {
    console.log("Hire Date:", record.hireDate);
    console.log("Planned Return Date:", record.plannedReturnDate);
    console.log(
      new Date(record.plannedReturnDate)
    );

    setHireTableId(record.hireTableId || "");

    setSelectedStatus(record.hireStatus || "");

    setHireName(record.hireText || "");

    setHireDate(
      record.hireDate
        ? new Date(record.hireDate).toISOString().split("T")[0]
        : ""
    );

    setPlannedReturnDate(
      record.plannedReturnDate
        ? new Date(record.plannedReturnDate)
          .toISOString()
          .split("T")[0]
        : ""
    );
  };
  /* Handler for record prop from order line dropdown end <-- */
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
        {isOpen ? "▼ Select Hire order" : "► Select hire Order"}
      </button>
      {isOpen && (
        <div>

          <div>

            <OpenHireRecordsDropdown
              value={selectedStatus}
              onChange={(event) => setSelectedStatus(event.target.value)}
              onRecordSelected={handleRecordSelected}
            />
          </div>
          <div>
            <h2>Hire details</h2>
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
            <h2>Hire transactions</h2>
          </div>
          <div>
            {/*<NewHireTransactionAccordion hireTableId={hireTableId} />*/}
            <AddHireTransactionAccordion />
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


