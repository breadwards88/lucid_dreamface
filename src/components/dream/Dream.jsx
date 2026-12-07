import "./Dream.css";
import { API_BASE_URL } from "../../config";
import DreamDialog from "./dialog/DreamDialog";
import { useState } from "react";

const Dream = (prop) => {
    const [showDream, setShowDream] = useState(true);
    const [dream, setDream] = useState(prop);
    const [showDialog, setShowDialog] = useState(false);


    const imageName = dream.img_name ?? dream.src ?? prop.img_name ?? prop.src;
    const location = dream.location ?? prop.location;
    const isMap = imageName?.includes("google.com/maps/embed");
    const imageSrc = imageName
        ? imageName.startsWith("http")
            ? imageName
            : `${API_BASE_URL}/${imageName.replace(/^\/?public\/?/, "").replace(/^\/+/, "")}`
        : null;
    const locationMapSrc = location
        ? `https://maps.google.com/maps?q=${encodeURIComponent(location)}&output=embed`
        : null;
    const iframeSrc = prop.iframeSrc || locationMapSrc || (isMap ? imageName : null);

    const showDetails = () => {
        setShowDialog(true);
    };
    const hideDetails = (e) => {
        e?.stopPropagation();
        setShowDialog(false);
    };
    const updateDream = (updatedDream) => {
        setDream(updatedDream);
        prop.onDreamUpdated(updatedDream);
    };
    const hideDream = () => {
        setShowDream(false);
    };
    return (
        <>
            {showDream && (
                <section className="dream" onClick={showDetails}>
                    <h4>{dream.title}</h4>
                    <h5>{dream.type}</h5>
                    {iframeSrc ? (
                        <iframe
                            src={iframeSrc}
                            title={`${prop.title} map`}
                            loading="lazy"
                        />
                    ) : imageSrc ? (
                        <img src={imageSrc} alt={prop.title} />
                    ) : null}
                </section>)
            }

            {showDialog &&
                <DreamDialog
                    _id={prop._id}
                    title={dream.title}
                    type={dream.type}
                    description={dream.description}
                    location={dream.location}
                    yes_count={dream.yes_count}
                    img_name={imageSrc}
                    iframeSrc={iframeSrc}
                    updateDream={updateDream}
                    hideDream={hideDream}
                    closeDialog={hideDetails}
                />}
        </>
    )
};

export default Dream;