import axios from "axios";

const UNSPLASH_BASE_URL = 'https://api.unsplash.com/search/photos';

export const GetPlacePhoto = async (query) => {
    try {
        const response = await axios.get(UNSPLASH_BASE_URL, {
            params: {
                query: query,
                client_id: import.meta.env.VITE_UNSPLASH_ACCESS_KEY,
                per_page: 1, // We only need the top photo
                orientation: 'landscape' // Look better on cards
            }
        });
        
        // Return the raw URL of the first result
        return response.data.results[0]?.urls?.regular;
    } catch (error) {
        console.error("Unsplash Error:", error);
        return null; // Return nothing if it fails
    }
};