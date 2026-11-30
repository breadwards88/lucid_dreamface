import React, { useState } from "react"
import { API_BASE_URL } from "../../../../config";

const DeleteDialog = (prop) => {
    const [result, setResult] = useState("");

    const deleteDream = async() => {
        setResult("Attempting Deletion...");
        const response = await fetch(`${API_BASE_URL}/api/dreams/${prop._id}`, {
            method: "DELETE"
        });

        if (response.status ===200){
            setResult("Dream Deleted Successfully");
            prop.closeDialog();
            prop.hideDream();
        }
    };

    return (
        <>
            <h3>Are you sure you want to delete the ({prop.title}) dream?</h3>
            <section id="delete-buttons">
                <button onClick={prop.closeDialog}>No</button>
                <button onClick={deleteDream}>Yes</button>
            </section>
            <p id="status-message">{result}</p>
        </>
    );
};

export default DeleteDialog;