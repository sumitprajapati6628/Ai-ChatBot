// import axios from "axios";

// const API = axios.create({
  
//   baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
//   headers: { "Content-Type": "application/json" }
// });

// API.defaults.retry = 0;

// export function setAuthHeader(token) {
//   API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
// }

// export default API;




import axios from "axios";
const API = axios.create({ baseURL: "http://localhost:5000/api", withCredentials: true });

export function setAuthHeader(token) {
  if (token) API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  else delete API.defaults.headers.common["Authorization"];
}

export default API;
