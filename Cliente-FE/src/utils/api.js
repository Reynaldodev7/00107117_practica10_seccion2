import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3010/api",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const fetchCustomers = async (searchCode = '') => {
    let url;

    if (searchCode) {
        url = `/customers/search?code=${searchCode}`;
    } else {
        url = "/customers"; 
    }

    const response = await API.get(url); 
    return response.data.data; 
};

export const registerSale = async (saleData) => {
    const response = await API.post("/sales", saleData); 
    return response.data;
};

export const fetchSales = async () => {
    const response = await API.get("/sales"); 
    return response.data.data; 
};

export const fetchSalesReport = async () => {
    const response = await API.get("/sales/report"); 
    return response.data.data;
};

export default API;