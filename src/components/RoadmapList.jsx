import React from "react";

const RoadmapList = ({ roadmap }) => {
    if (!roadmap || roadmap.length === 0) {
        return <p>No roadmap found for this career.</p>;
    }

    return (
        <div className="roadmap-list">
            {roadmap.map((item) => (
                <div key={item.id} className="roadmap-card">
                    <h2>{item.title}</h2>
                    <ul>
                        {item.steps?.map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default RoadmapList;
