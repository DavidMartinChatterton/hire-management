
export async function createHireRecord(payload) {
    console.log("createHireRecord payload", payload);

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

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error || "Failed to create hire record"
        );
    }

    return data;
}