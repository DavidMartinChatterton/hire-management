import { useState, useEffect } from "react";
function OpenOrderLineHireRecordsDropdown({ value, onChange, onRecordSelected }) {
    const [openOrderLineHireRecords, setOpenHireRecords] = useState([]);
    
    useEffect(() => {

        fetch("http://127.0.0.1:5000/openOrderLineHireRecords")
            .then(response => response.json())
            .then(data => {

                setOpenHireRecords(data.openOrderLineHireRecords);

            })
            .catch(error => {

                console.error(error);
            });
    }, []);

    return (   
        <select
            value={value}
            onChange={(e) => {

                const selectedRecord = openOrderLineHireRecords.find(
                    openOrderLinehireRecord =>
                        String(openOrderLinehireRecord.orderLineTableId) === String(e.target.value)
                );

                onChange(e);

                if (selectedRecord) {
                    onRecordSelected(selectedRecord.orderLineTableId);
}
            }}      
        >
            <option value="">
                Select Hire Order
            </option>

            {openOrderLineHireRecords.map(openOrderLineHireRecord => (
                <option
                    key={openOrderLineHireRecord.orderLineTableId}
                    value={openOrderLineHireRecord.orderLinehireTableId}
                >
                    {openOrderLineHireRecord.custName} | {openOrderLineHireRecord.resourceName}
                </option>
            ))}
        </select>
         
    );
}
export default OpenOrderLineHireRecordsDropdown;