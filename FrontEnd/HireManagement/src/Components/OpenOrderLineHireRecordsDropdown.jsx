import { useState, useEffect } from "react";
function OpenOrderLineHireRecordsDropdown({ value, onChange, onRecordSelected }) {
    const [openOrderLineHireRecords, setOpenHireRecords] = useState([]);
    const handleChange = (event) => {

    const selectedId = event.target.value;

    const selectedRecord = records.find(
        r => r.orderLineTableId === selectedId
    );

    if (selectedRecord) {
        onRecordSelected(selectedRecord);
    }
};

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
                    onRecordSelected(selectedRecord); 
                
                }
                

               
            }}      
        >
    <option value="">
        Select Hire Order
    </option>

{
    openOrderLineHireRecords.map(openOrderLineHireRecord => (
        <option
              key={openOrderLineHireRecord.orderLineTableId}
            value={openOrderLineHireRecord.orderLineTableId}
        >
            {openOrderLineHireRecord.custName} | {openOrderLineHireRecord.resourceName}
        </option>
    ))
}
        </select >
         
    );
}
export default OpenOrderLineHireRecordsDropdown;