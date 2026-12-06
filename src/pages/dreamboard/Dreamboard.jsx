import Hero from "../../components/hero/HeroDB";
import Dreamlisting from "../../components/dreamlisting/Dreamlisting";
import Contact from "../../components/contact/Contact";
import Dreammaker from "../../components/dreammaker/Dreammaker";
import {useState } from "react";

const Dreamboard = () => {
    const [refreshKey, setRefreshKey] = useState(0);
    const handleDreamAdded = () => setRefreshKey((key) => key + 1);
    return (
        <div id ="dreamboard" className="page">
            <Hero />
            <Dreamlisting refreshKey={refreshKey} />
            <Dreammaker onDreamAdded={handleDreamAdded} />
            <Contact />
        </div>
    );
}

export default Dreamboard;