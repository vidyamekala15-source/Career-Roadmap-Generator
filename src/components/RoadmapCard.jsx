import React from 'react'
const RoadmapCard = ({ title, steps }) => {
    return (
        <div className='roadmap-card'>
            <h2>{title}</h2>
            <ol>
                {steps && steps.map((step, index) => (
                    <li key={index}>{step}</li>
                ))}

            </ol>
        </div>
    )
}

export default RoadmapCard
