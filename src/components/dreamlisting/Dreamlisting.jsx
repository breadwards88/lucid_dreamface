import "./Dreamlisting.css";
import Dream from "../dream/Dream";
import axios from "axios";
import {useState, useEffect} from "react";
import{ API_BASE_URL } from "../../config";

const Dreamlisting = ({refreshKey}) => {
    const [dreams, setDreams] = useState([]);
    const [pending, setPending] = useState(true);

    const updateDream = (updatedDream) => {
        setDreams((currentDreams) =>
            currentDreams
                .map((dream) => dream._id === updatedDream._id ? updatedDream : dream)
                .sort((a, b) => {
                    const countDifference = (b.yes_count || 0) - (a.yes_count || 0);
                    return countDifference || String(a._id).localeCompare(String(b._id));
                })
        );
    };

    //post pageload
    useEffect(() => {
        const loadDreams = async () => {
            const response = await axios.get(`${API_BASE_URL}/api/dreams/`);
            setPending(false);
            setDreams(response.data);
        };
        loadDreams();
    }, [refreshKey]);

    return (
        <div id="section2">
            <h2 className="center">Dreamboard</h2>
            <h4 className="center">What do you dream of?</h4>

            <section className="slot-DB">
                <div id="dreamlist" className="gridDB" >
                    {pending && <p>Loading...</p>}
                    {dreams.map((dream) => (
                        <Dream
                            key={dream._id}
                            _id={dream._id}
                            title={dream.title}
                            type={dream.type}
                            location={dream.location}
                            img_name={dream.img_name}
                            description={dream.description}
                            yes_count={dream.yes_count}
                            onDreamUpdated={updateDream}
                        />
                    ))}
                </div>
            </section>
        </div>

    )
}

export default Dreamlisting;