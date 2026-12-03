<div className="HireTranactionsGrid">
    <table className="HireTransactionsGrid">
        <thead>
            <tr>
                <th>Date</th>
                <th>Transaction Type</th>
                <th>Resource</th>
                <th>Notes</th>
            </tr>
        </thead>

        <tbody>
            {transactions.map((transaction, index) => (
                <tr key={index}>
                    <td>{transaction.transactionDate}</td>
                    <td>{transaction.transactionType}</td>
                    <td>{transaction.resourceDescription}</td>
                    <td>{transaction.notes}</td>
                </tr>
            ))}
        </tbody>
    </table>
</div>