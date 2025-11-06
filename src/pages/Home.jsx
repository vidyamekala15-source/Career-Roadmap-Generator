import React, { useState } from 'react'
import '../index.css'
import { getdata } from '../services/api';
import RoadmapList from "../components/RoadmapList";
import Loader from "../components/Loader";
const Home = () => {
    const [career, setCareer] = useState("");
    const [roadmap, setRoadmap] = useState(null);
    const [loading, setLoading] = useState(false);

    async function handleGenerate() {
        if (!career.trim()) return;
        setLoading(true);
        try {
            const data = await getdata(career);
            setRoadmap(data);
        } catch (error) {
            console.error(error);
            alert("Failed to fetch roadmap");
        } finally {
            setLoading(false);
        }
    }
    return (
        <div className="home">
            <h1>Career Roadmap Generator</h1>
            <p>Plan your professional journey with a personalized roadmap</p>

            <div className="input-section">
                <input
                    type="text"
                    placeholder="Enter your career goal (e.g. Software Engineer)"
                    value={career}
                    onChange={(e) => setCareer(e.target.value)}
                />
                <button onClick={handleGenerate}>Generate Roadmap</button>
            </div>

            {loading && <Loader />}
            {roadmap && <RoadmapList roadmap={roadmap} />}

        </div >
    )
}

export default Home
