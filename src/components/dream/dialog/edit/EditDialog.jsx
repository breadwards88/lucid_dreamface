import { useState } from "react";
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Select from 'react-select';
import { API_BASE_URL } from "../../../../config";
import {
    addEndDateSentence,
    getEndDateFromDescription,
    removeEndDateSentence
} from "../scripts/dreamDescription";
import './EditDialog.css';

const EditDailog = (prop) => {

    const [result, setResult] = useState("");
    const [prevSrc, setPrevSrc] = useState(prop.img_name || "");

    const dreamOptions = [
        { value: 'Short-term', label: 'Short-term' },
        { value: 'Long-term', label: 'Long-term' },
        { value: 'Destination', label: 'Destination' },
        { value: 'Time Sensitive', label: 'Time Sensitive' }
    ];
    const [selectedDreamType, setSelectedDreamType] = useState(
        () => dreamOptions.find(option => option.value === prop.type) || null
    );
    const [endDate, setEndDate] = useState(() => getEndDateFromDescription(prop.description));

    const uploadImage = (e) => {
        setPrevSrc(URL.createObjectURL(e.target.files[0]));
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setResult("... changing dream");

        const formData = new FormData(e.currentTarget);

        if(!selectedDreamType) {
            setResult("Please select a dream type.");
            return;
        }
        formData.set("type", selectedDreamType.value);
        const description = removeEndDateSentence(String(formData.get("description") || ""));
        formData.set(
            "description",
            selectedDreamType.value === "Time Sensitive"
                ? addEndDateSentence(description, endDate)
                : description
        );
        formData.delete("endDate");

        const response = await fetch(`${API_BASE_URL}/api/dreams/${prop._id}`, {
            method: "PUT",
            body: formData,
        });

        if (response.status === 200) {
            const updatedDream = await response.json();
            setResult("Dream changed successfully!");
            prop.updateDream(updatedDream);
            prop.closeDialog();
        } else {
            setResult("Error changing dream.");
        }
    };

    return (
        <form id="edit-property-form" onSubmit={onSubmit}>
            <h3>Dream Editor</h3>
            <p>
                <label htmlFor="title" className="edit-headers">Dream Name:</label>
                <input type="text" id="title" name="title" defaultValue={prop.title} required />
            </p>
            <p>
                <label htmlFor="description" className="edit-headers">Description:</label>
                <input type="text" id="title" name="description" defaultValue={prop.description} required />
            </p>
            <p className="dream-type-select">
                        <label for="title" className="edit-headers">Select a Dream Type:</label>
                        <Select className="dream-type-section"
                            inputId="dream-type"
                            value={selectedDreamType}
                            onChange={setSelectedDreamType}
                            options={dreamOptions}
                            isSearchable={true}
                        />

                        {selectedDreamType?.value === "Destination" && (
                            <div>
                                <label htmlFor="location" className="edit-headers">Destination Location:</label>
                                <input
                                    type="text"
                                    id="location"
                                    name="location"
                                    defaultValue={prop.location || ""}
                                    placeholder="Enter a place or address"
                                    required
                                />
                            </div>
                        )}

                        {selectedDreamType?.value === "Time Sensitive" && (
                            <div>
                                <label htmlFor="end-date">Select an End Date:</label>
                                <DatePicker className="date-picker"
                                    selected={endDate}
                                    onChange={(date) => setEndDate(date)}
                                    dateFormat="MM/dd/yyyy"
                                    name="endDate"
                                />
                            </div>

                        )}
                    </p>

            <section>
                <div>
                    <p id="img-prev-section">
                        {prevSrc !== "" ?
                            (<img id="img-prev" src={prevSrc} alt="Dream preview" />) :
                            ("")
                        }
                    </p>
                </div>
                <p id="img-upload">
                    <label htmlFor="img_name">Upload Image:</label>
                    <input type="file" id="img_name" name="img_name" accept="image/*" onChange={uploadImage} />
                </p>
            </section>
            <p>
                <button className = "formbtn" type="submit">Submit</button>
            </p>
            <p id="status-message">{result}</p>
        </form>

    );
};

export default EditDailog;