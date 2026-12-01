import "./DetailsDialog.css";

const DetailsDialog = (prop) => {

    return (
        <>
            <h3>{prop.title}</h3>
            <section id="edit-links">
                <a className="linksd" href="edit-link" onClick={prop.showEdit}>Edit Dream &#9998;</a>
                <a className="linksd" href="delete-link" onClick={prop.showDelete}>Delete Dream &#x2715;</a>
            </section>
            {prop.img_name && <img src={prop.img_name} alt={prop.title || "Dream"} />}
            <h4>Title:</h4>
            <p>{prop.title}</p>
            <h4>Type:</h4>
            <p>{prop.type}</p>
            <h4>Description:</h4>
            <p>{prop.description}</p>
        </>
    );
};

export default DetailsDialog;