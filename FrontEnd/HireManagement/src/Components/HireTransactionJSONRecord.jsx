import { useEffect } from "react";

function HireTransactionJSONRecord({
    hireTableId,
    selectedTransactionTypeTableId,
    transactionDate,
    notes,
    amount,
    onHireTransactionCreated
}) {

    const createHireTransaction = async () => {
        console.log("hireTableId:", hireTableId);
        console.log("selectedTransactionTypeTableId:", selectedTransactionTypeTableId);
        console.log("transactionDate:", transactionDate);
        console.log("notes:", notes);
        console.log("Amount", amount)
        
        const payload = {
            hireTableId: hireTableId,
            selectedTransactionTypeTableId: selectedTransactionTypeTableId,
            transactionDate: transactionDate,
            notes: notes,
            amount: amount
        };
        console.log("Hello")
        try {

            console.log("Sending payload:", payload);

            const response = await fetch(
                "http://127.0.0.1:5000/saveHireTransactionRecord",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(payload)
                }
            );

            const data = await response.json();

            console.log("Success:", data);

            if (onHireTransactionCreated) {
                onHireTransactionCreated(data.HireTransactionTableId);
            }

        } catch (error) {
            console.error("Error creating hire transaction:", error);
        }
    };

    useEffect(() => {
        console.log("HireTransactionJSONRecord mounted");
        createHireTransaction();
    }, []);

    return null;
}

export default HireTransactionJSONRecord;