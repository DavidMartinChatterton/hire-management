/*
    Created by: M Chatterton On: #
    Function details
    return all hire staus options
*/
import { useState, useEffect } from "react";
function HireStatusDropdown({ value, onChange }) {
    // Stores the list returned from Flask
    const [hireStatuses, setHireStatuses] = useState([]); /*hire status dropdoen prop */
    const [selectedHireStatus, setSelectedHireStatus] = useState(null); /* Hire status prop */
    
    useEffect(() => {
        const controller = new AbortController();

        fetch("http://127.0.0.1:5000/selectedHireStatus", {
            signal: controller.signal
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Unable to load hire statuses (${response.status})`);
                }
                return response.json();
            })
            .then(data => {
                setHireStatuses(data.hireStatusRecord ?? []);
            })
            .catch(error => {
                if (error.name !== "AbortError") {
                    console.error(error);
                }
            });

        return () => controller.abort();
    }, []);

    return (
        <select
            value={value}
            onChange={onChange}
        >
            <option value="">
                Select Status
            </option>
           
            {hireStatuses.map(hireStatus => (
                <option
                    key={hireStatus.hireStatusTableId}
                    value={hireStatus.hireStatusTableId}
                >
                    {hireStatus.description} 

                </option>
            ))}
        </select>
    );
    
   
}
export default HireStatusDropdown;