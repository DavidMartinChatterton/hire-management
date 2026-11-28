import { useState } from "react";
import HireTransactionTypesDropdown from "./HireTransactionTypesDropdown";
import HireTransactionJSONRecord from "./HireTransactionJSONRecord";

export default function NewHireTransactionAccordion({ hireTableId }) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedTransactionTypeTableId, setSelectedTransactionTypeTableId] = useState("");
    const [transactionDate, setTransactionDate] = useState("");
    const [notes, setNotes] = useState("");
    const [createTransaction, setCreateTransaction] = useState(false);

    console.log(
    "selectedTransactionTypeTableId:",
    selectedTransactionTypeTableId
    );
    return (
        <div>

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? "▼ New hire transaction" : "▶ New hire transaction"}
            </button>

            {isOpen && (
                <div>
                    
                    <div>
                        <p>Add transaction to new hire</p>
                        <HireTransactionTypesDropdown
                            value={selectedTransactionTypeTableId}
                            onChange={e => setSelectedTransactionTypeTableId(e.target.value)}
                            onRecordSelected={setSelectedTransactionTypeTableId}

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
                        <label htmlFor="hireName">Notes:</label>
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
                    selectedTransactionTypeTableId={selectedTransactionTypeTableId}
                    transactionDate={transactionDate}
                    notes={notes}
                    ammount={0}
                />
            )}

        </div>
    )
};