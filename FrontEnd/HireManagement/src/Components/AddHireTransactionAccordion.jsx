import { useState } from "react";
import OpenHireRecordsDropdown from "./OpenHireRecordsDropdown";
import HireTransactionTypesDropdown from "./HireTransactionTypesDropdown";
import HireTransactionJSONRecord from "./HireTransactionJSONRecord";

export default function AddHireTransactionAccordion() {
    const [isOpen, setIsOpen] = useState(false);
    const [hireTableId, setHireTableId] = useState("");
    const [selectedHireTransactionTypeTableId, setSelectedHireTransactionTypeTableId] = useState("");
    const [transactionDate, setTransactionDate] = useState("");
    const [notes, setNotes] = useState("");
    const [amount, setAmount] = useState("");
    const [createTransaction, setCreateTransaction] = useState(false);
    
    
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
                    <div>
                    <OpenHireRecordsDropdown
                        value={hireTableId}
                        onChange={e => setHireTableId( e.target.value)}
                        onRecordSelected={setHireTableId}
                    />
                    </div>
                    <div>
                    <HireTransactionTypesDropdown
                        value={selectedHireTransactionTypeTableId}
                        onChange={e => setSelectedHireTransactionTypeTableId( e.target.value)}
                        onRecordSelected={setSelectedHireTransactionTypeTableId}
                    
                    />
                    </div>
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
                    
                    <button
                        type="button"
                        onClick={() => {
                            console.log("Create Transaction clicked");
                            setCreateTransaction(true);
                        }}
                    >
                        Create Transaction
                    </button>
                </div>
            )}

              {createTransaction && (
                <HireTransactionJSONRecord
                    hireTableId={hireTableId}
                    selectedHireTransactionTypeTableId={selectedHireTransactionTypeTableId}
                    transactionDate={transactionDate}
                    notes={notes}
                    amount={amount}
                    onHireTransactionCreated={(id) => {
                    console.log("Created:", id);
                    setCreateTransaction(false);
    }}

                    
                />
            )}
        </div>
    )
};