import axios from "axios";

const api = axios.create({baseURL: "http://localhost:5000/api", withCredentials: true});

const setAuthHeader = (accessToken: string) => {
  if (accessToken) {
    api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export { api, setAuthHeader };