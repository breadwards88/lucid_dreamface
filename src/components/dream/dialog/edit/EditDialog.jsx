import React, { useState } from "react";
import { API_BASE_URL } from "../../../../config";

const EditDailog = (prop) => {

    const [result, setResult] = useState("");
    const [prevSrc, setPrevSrc] = useState('${API_BASE_URL}/images/' + prop.main_image);

    const uploadImage = (e) => {
        setPrevSrc(URL.createObjectURL(e.target.files[0]));
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setResult("... changing dream");

        const formData = new FormData(e.target);

        const response = await fetch(`${API_BASE_URL}/dreams/${prop.id}`, {
            method: "PUT",
            body: formData,
        });

        if (response.status === 200) {
            setResult("Dream changed successfully!");
            prop.closeDialog();
            prop.updateDream(await response.json());
        } else {
            setResult("Error changing dream.");
        }
    };

    return (
        <form id="edit-property-form" onSubmit={onSubmit}>
            <p>
                <label htmlFor="title">Dream Name:</label>
                <input type="text" id="title" name="title" defaultValue={prop.title} required />
            </p>
            <p>
                <label htmlFor="description">Description:</label>
                <input type="text" id="title" name="description" defaultValue={prop.description} required />
            </p>
            <p>
                <label htmlFor="type">Dream Type:</label>
                <input type="select" id="type" name="type" defaultValue={prop.type} required />
            </p>

            <section>
                <div>
                    <p id="img-prev-section">
                        {prevSrc != "" ?
                            (<img id="img-prev" src={prevSrc}></img>) :
                            ("")
                        }
                    </p>
                </div>
                <p id="img-upload">
                    <label htmlFor="img">Upload Image:</label>
                    <input type="file" id="img" name="img" accept="image/*" onChange={uploadImage} />
                </p>
            </section>
            <p>
                <button type="submit">Submit</button>
            </p>
            <p id="status-message">{result}</p>
        </form>

    );
};

export default EditDailog;