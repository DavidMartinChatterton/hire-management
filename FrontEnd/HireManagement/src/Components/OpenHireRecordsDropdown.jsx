import { useState, useEffect } from "react";
function OpenHireRecordsDropdown({ value, onChange, onRecordSelected }) {
    // Stores the list returned from Flask
    const [openHireRecords, setOpenHireRecords] = useState([]);
    const [selectedHireRecord, setSelectedHireRecord] = useState(null); // orderline record

    const [hireTableId, setHireTableId] = useState("");

    useEffect(() => {

        fetch("http://127.0.0.1:5000/openHireRecords")
            .then(response => response.json())
            .then(data => {

                setOpenHireRecords(data.openHireRecords);

            })
            .catch(error => {

                console.error(error);
            });
    }, []);

    return (
        <select
            value={value}
            onChange={(e) => {

                const selectedRecord = openHireRecords.find(
                    hireRecord =>
                        String(hireRecord.hireTableId) === String(e.target.value)
                );

                setSelectedHireRecord(selectedRecord);
               
                onChange(e);

                if (selectedRecord) {
                    onRecordSelected(selectedRecord.hireTableId);
}
            }}
 
        >
            <option value="">
                Select Hire Order
            </option>

            {openHireRecords.map(hireRecord => (
                <option
                    key={hireRecord.hireTableId}
                    value={hireRecord.hireTableId}
                >
                    {hireRecord.custName} | {hireRecord.resourceName}
                </option>
            ))}

        </select>
    );
}
export default OpenHireRecordsDropdown;