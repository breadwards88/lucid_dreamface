import React, { useState } from "react"
import { API_BASE_URL } from "../../../../config";
import './DeleteDialog.css';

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
                <button className="delete-btny" onClick={deleteDream}>Yes</button>
                <button className="delete-btnn" onClick={prop.closeDialog}>No</button>
            </section>
            <p id="status-message">{result}</p>
        </>
    );
};

export default DeleteDialog;