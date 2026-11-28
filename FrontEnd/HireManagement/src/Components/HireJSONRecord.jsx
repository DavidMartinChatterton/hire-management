function HireJSONRecord({
    selectedOrderLine,
    selectedStatus,
    hireName,
    hireDate,
    plannedReturnDate,
    onHireCreated
   

}) {
    const createHireHeader = async () => {
        const payload = {
            selectedOrderLine: selectedOrderLine,
            selectedStatus: selectedStatus,
            hireText: hireName,
            hireDate: hireDate,
            plannedReturnDate: plannedReturnDate,


        };
        try {
            const response = await fetch(
                "http://127.0.0.1:5000/saveHireRecord",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(payload)
                }
            );
            console.log("onHireCreated:", onHireCreated);
            const data = await response.json();
            console.log("Success:", data);
            console.log("Calling onHireCreated");
        /*
        Flask has returned a newly-created HireTableId.

        onHireCreated is a callback function supplied by
        HireDetailsAccordion.

        Calling onHireCreated(data.HireTableId) notifies
        HireDetailsAccordion that a new Hire record has
        been created and provides the new HireTableId.

        Component communication pattern:

        Parent → Child
            Props carry data and functions down.

        Child → Parent
            Children communicate upwards by calling
            functions supplied by their parent.

        The parent component remains the owner of state.
       
        */
            onHireCreated(data.HireTableId);




        } catch (error) {
            console.error("Error creating hire:", error);
        }
    };
    return (
        <button onClick={createHireHeader}>
            Create Hire Header
        </button>
    );
}
export default HireJSONRecord;


