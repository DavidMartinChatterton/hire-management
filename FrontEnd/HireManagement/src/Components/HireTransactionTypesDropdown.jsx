import { useState, useEffect } from "react";
function HireTransactionTypesDropdown({ value, onChange, onRecordSelected }) {
    // Stores the list returned from Flask
    const [hireTransactionTypes, setHireTransactionTypes] = useState([]);
    const [selectedTransTyhireTransactionTyprTableIdpeRecord, setSelectedTransTypeRecord] = useState(null); // orderline record

    const [hireTransactionTyprTableId, sethireTransactionTyprTableId] = useState("");
    
    useEffect(() => {

        fetch("http://127.0.0.1:5000/hireTransactionTypes")
            .then(response => response.json())
            .then(data => {

                setHireTransactionTypes(data.hireTransactionTypes);

            })
            .catch(error => {

                console.error(error);
            });
    }, []);
    
    return (
        <select
            value={value}
            onChange={(e) => {

                const selectedRecord = hireTransactionTypes.find(
                    transactionTypes =>
                        String(hireTransactionTypes.transactionTypeTableId) === String(e.target.value)
                );
                    
                setSelectedTransTypeRecord(selectedRecord);
               
                onChange(e);

                if (selectedRecord) {
                    onRecordSelected(selectedRecord.HireTransType);
}
            }}
 
        >
            <option value="">
                Select transaction type
            </option>

            {hireTransactionTypes.map(HireTransType => (
                <option
                    key={HireTransType.transactionTypeTableId}
                    value={HireTransType.transactionTypeTableId}
                >
                    {HireTransType.description} -
                </option>
            ))}

        </select>
    );
}

export default HireTransactionTypesDropdown;