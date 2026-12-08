import { useState } from "react";
import OpenOrderLineHireRecordsDropdown from "./OpenOrderLineHireRecordsDropdown";
import HireStatusDropdown from "./HireStatusDropdown";
import AddHireTransactionAccordion from "./AddHireTransactionAccordion";
import { createHireRecord } from "./HireService";


export default function HireDetailsAccordion({
  orderLineTableId,
  onOrderLineTableIdChange
}) {
 
  const [isOpen, setIsOpen] = useState(false);
  const [hireName, setHireName] = useState("");
  const [hireDate, setHireDate] = useState("");
  const [plannedReturnDate, setPlannedReturnDate] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [hireTableId, setHireTableId] = useState("");
  const [transactionRefreshKey, setTransactionRefreshKey] = useState(0);
  const [dropdownRefreshKey, setDropdownRefreshKey] = useState(0);
  
  const handleRecordSelected = (record) => {
    setHireTableId(record.hireTableId || "");

    setSelectedStatus(record.hireStatus || "");
    onOrderLineTableIdChange(record.orderLineTableId || "");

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
  /* call service start ---> */
  const handleCreateHire = async () => {
    const payload = {
      orderLineTableId,
      hireName,
      hireDate,
      plannedReturnDate,
      hireStatusTableId: selectedStatus
    };
    try {
      const data = await createHireRecord(payload);

      console.log("Success:", data);

      setHireTableId(data.HireTableId);

      setDropdownRefreshKey(prev => prev + 1);
    } catch (error) {
      console.error(error);
    }
  };
  /* call service end <--- */
  console.log(hireTableId);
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
            <OpenOrderLineHireRecordsDropdown
              key={dropdownRefreshKey}
              value={orderLineTableId || ""}
              onChange={(event) => {
                onOrderLineTableIdChange(event.target.value);
              }}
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
            <button
              onClick={handleCreateHire}
              disabled={!!hireTableId}
            >
              Create Hire Header
            </button>
          </div>

          <div>
            <h2>Hire transactions</h2>
          </div>
          <div>
            <AddHireTransactionAccordion hireTableId={hireTableId}
              transactionRefreshKey={transactionRefreshKey}
              onHireTransactionCreated={() => {
                console.log("Incrementing refresh key");
                setTransactionRefreshKey(prev => prev + 1);
              }} />
          </div>

        </div>
      )}
    </div>
  )

}


