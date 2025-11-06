const BASE_URL = "https://690c9e5ea6d92d83e84e8635.mockapi.io/roadmaps";

export const getdata = async (career) => {
    try {
        // Optional filtering logic (depends on your API setup)
        const response = await fetch(BASE_URL);
        const data = await response.json();

        // If you want to filter by entered career (case-insensitive)
        const result = data.filter((item) =>
            item.title.toLowerCase().includes(career.toLowerCase())
        );

        return result.length > 0 ? result : data; // fallback if no match found
    } catch (error) {
        console.error("API fetch failed:", error);
        throw error;
    }
};
