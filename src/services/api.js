import axios from "axios";

const API = "http://localhost:5000/api/settings";

export const getSettings = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const updateSettings = async (data) => {
  const res = await axios.put(API, data);
  return res.data;
};

export const fetchSafeZones = async () => {
  return [
    { name: "Police Station", lat: 28.6, lng: 77.2 },
    { name: "Hospital", lat: 28.61, lng: 77.21 },
  ];
};
