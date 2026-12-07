import "./DreamDialog.css";
import {useState} from "react";
import EditDialog from "./edit/EditDialog";
import DeleteDialog from "./delete/DeleteDialog";
import DetailsDialog from "./details/DetailsDialog";


const DreamDialog = (prop) => {
    const [showDialog, setShowDialog] = useState("details");

    const showEditDialog = (e) => {
        e.preventDefault();
        setShowDialog("edit");
    }

    const showDeleteDialog = (e) => {
        e.preventDefault();
        setShowDialog("delete");
    }

    return (
        <div id="dream-dialog" className="w3-modal">
            <div className="w3-modal-content">
                <div className="w3-container">
                    <span id="dialog-close" className="w3-button w3.display-topright" onClick={prop.closeDialog}>
                        &times;
                    </span>
                </div>
                <div id="dream-dialog-content">
                    {showDialog === "details" ? (
                        <DetailsDialog
                            title={prop.title}
                            type={prop.type}
                            description={prop.description}
                            location={prop.location}
                            yes_count={prop.yes_count}
                            iframeSrc={prop.iframeSrc}
                            img_name={prop.img_name}
                            _id={prop._id}
                            updateDream={prop.updateDream}
                            showEdit={showEditDialog}
                            showDelete={showDeleteDialog}
                        />
                    ) : showDialog === "edit" ? (
                        <EditDialog
                            title={prop.title}
                            type={prop.type}
                            description={prop.description}
                            location={prop.location}
                            iframeSrc={prop.iframeSrc}
                            img_name={prop.img_name}
                            _id={prop._id}
                            updateDream={prop.updateDream}
                            closeDialog={prop.closeDialog}
                        />
                    ) : (
                        <DeleteDialog
                            title={prop.title}
                            _id={prop._id}
                            hideDream={prop.hideDream}
                            closeDialog={prop.closeDialog}
                        />
                    )}
                </div>
            </div>
        </div>
    )

};

export default DreamDialog;