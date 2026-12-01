import { useState, useEffect } from "react";
function OpenHireLinesDropdown({ value, onChange, onRecordSelected }) {
    // Stores the list returned from Flask
    const [hireLines, setHireLines] = useState([]);
    const [selectedOrderLineRecord, setSelectedOrderLineRecord] = useState(null); // orderline record

    useEffect(() => {

        fetch("http://127.0.0.1:5000/openHireLines")
            .then(response => response.json())
            .then(data => {

                setHireLines(data.hireOrderList);

            })
            .catch(error => {

                console.error();
            });
    }, []);

    return (
        <select
            value={value}
            onChange={(e) => {

                const selectedRecord = hireLines.find(
                    hireLine =>
                        String(hireLine.orderLineTableId) === String(e.target.value)
                );

                setSelectedOrderLineRecord(selectedRecord);
               
                onChange(e);
            }}
        >
            <option value="">
                Select Hire Order
            </option>

            {hireLines.map(hireLine => (
                <option
                    key={hireLine.orderLineTableId}
                    value={hireLine.orderLineTableId}
                >
                     {/*{hireLine.orderLineName} - {hireLine.custName}*/}
                     {hireLine.custName} || {hireLine.ResourceDescription}
                     {/*{hireLine.orderLineName}*/}
                </option>
            ))}

        </select>
    );
}
export default OpenHireLinesDropdown;