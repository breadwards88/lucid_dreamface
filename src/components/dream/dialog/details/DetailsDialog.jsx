import "./DetailsDialog.css";
import { useState } from "react";
import { API_BASE_URL } from "../../../../config";

const DetailsDialog = (prop) => {
    const [sharing, setSharing] = useState(false);
    const [shareResult, setShareResult] = useState("");

    const shareDream = async() => {
        setSharing(true);
        setShareResult("");

        try {
            const response = await fetch(`${API_BASE_URL}/api/dreams/${prop._id}/share`, {
                method: "POST"
            });

            if (!response.ok) {
                const errorDetails = await response.text();
                console.error("Dream share failed:", response.status, errorDetails);
                setShareResult(`Could not record your share (${response.status})`);
                return;
            }

            const updatedDream = await response.json();
            prop.updateDream(updatedDream);
            setShareResult("Thanks for sharing this dream!");
        } catch (error) {
            console.error("Dream share failed:", error);
            setShareResult("Could not reach the server. Please try again.");
        } finally {
            setSharing(false);
        }
    };

    return (
        <>
            <h3>{prop.title}</h3>
            <section id="edit-links">
                <a className="linksd" href="edit-link" onClick={prop.showEdit}>Edit Dream &#9998;</a>
                <a className="linksd" href="delete-link" onClick={prop.showDelete}>Delete Dream &#x2715;</a>
            </section>
            {prop.iframeSrc ? (
                <iframe src={prop.iframeSrc} title={`${prop.title} map`} loading="lazy" />
            ) : prop.img_name ? (
                <img src={prop.img_name} alt={prop.title || "Dream"} />
            ) : null}
            <h4>Title:</h4>
            <p>{prop.title}</p>
            <h4>Type:</h4>
            <p>{prop.type}</p>
            <h4>Description:</h4>
            <p>{prop.description}</p>
            <h4>Do you share this dream?</h4>
            <button className="formbtn" type="button" onClick={shareDream} disabled={sharing}>
                Yes
            </button>
            <p>Yes count: {prop.yes_count || 0}</p>
            <p aria-live="polite">{shareResult}</p>
        </>
    );
};

export default DetailsDialog;