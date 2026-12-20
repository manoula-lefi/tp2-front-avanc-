import axios from 'axios';

// Pour brancher une vraie API, il suffit de changer baseURL.
const api = axios.create({
  baseURL: `${process.env.PUBLIC_URL}/data`,
  timeout: 10000,
});

export default api;
