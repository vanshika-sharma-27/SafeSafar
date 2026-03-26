const BASE_URL = "http://localhost:5000/api"; // change later

export const api = {
  post: async (endpoint, data) => {
    try {
      const res = await fetch(`${BASE_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "API Error");
      }

      return result;
    } catch (error) {
      throw error;
    }
  },
};