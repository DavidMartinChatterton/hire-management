import { useState } from "react";
import OpenHireRecordsDropdown from "./OpenHireRecordsDropdown";
import HireTransactionTypesDropdown from "./HireTransactionTypesDropdown";

export default function AddHireTransactionAccordion() {
    const [isOpen, setIsOpen] = useState(false);
    const [hireTableId, setHireTableId] = useState("");
    const [selectedTransactionTypeTableId, setSelectedTransactionTypeTableId] = useState("");
    const [transactionDate, setTransactionDate] = useState("");
    const [notes, setNotes] = useState("");
    const [amount, setAmount] = useState("");
    
    
    return (
        
        <div>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? "▼ Add hire transactions" : "▶ Add hire transactions"}
            </button>

            {isOpen && (
                <div>
                    <p>Add transaction to new selected hire</p> 
                    <OpenHireRecordsDropdown
                        value={hireTableId}
                        onChange={e => setHireTableId( e.target.value)}
                        onRecordSelected={setHireTableId}
                    />
                    <HireTransactionTypesDropdown
                        value={selectedTransactionTypeTableId}
                        onChange={e => setSelectedTransactionTypeTableId( e.target.value)}
                        onRecordSelected={setSelectedTransactionTypeTableId}
                    
                    />
                    <div>
                        <label htmlFor="transactionDate">Hire date:</label>
                        <input
                        id="transactionDate"
                        name="transactionDate"
                        type="date"
                        autoComplete="date"
                        value={transactionDate}
                        onChange={(event) => setTransactionDate(event.target.value)}
                        required
                        />
                    </div>
                     <div>
                        <label htmlFor="Notes">Notes:</label>
                        <input
                        id="notes"
                        name="notes"
                        type="text"
                        autoComplete="name"
                        placeholder="Enter notes"
                        value={notes}
                        onChange={(event) => setNotes(event.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="Amounts">Charge:</label>
                        <input
                        id="amount"
                        name="amount"
                        type="number"
                        value={amount}
                        onChange={(event) => setAmount(event.target.value)}
                        />
                    </div>
                </div>
            )}
        </div>
    )
};