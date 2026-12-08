import { useState, useEffect } from "react";

function HireTransactionsGrid({ hireTableId, refreshKey }) {
    /* hireTransactions = container holding transaction rows */
    const [hireTransactions, setHireTransactions] = useState([]);
    

    useEffect(() => {
        fetch(`http://127.0.0.1:5000/getHireTransactions?hireTableId=${hireTableId}`)
            .then(response => response.json())
            .then(data => {
                 console.log("data =", data);
    console.log("first row =", data.hireTransactions[0]);
    console.log("refreshKey =", refreshKey);

                setHireTransactions(data.hireTransactions || []);
            })
            .catch(error => {
                console.error(error);
            });

    }, [hireTableId,refreshKey]);
    return (
        <table>

            <thead>
                <tr>
                    <th>Trans type</th>
                    <th>Notes</th>
                    <th>Trans date</th>
                </tr>
            </thead>

            <tbody>

                {hireTransactions.map((transaction, index) => (
                    <tr key={index}>
                        <td>{transaction.transType}</td>
                        <td>{transaction.notes}</td>
                        <td>{transaction.transDate}</td>
                    </tr>
                ))}

            </tbody>

        </table>
    );
}

export default HireTransactionsGrid;