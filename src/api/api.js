import axios from 'axios';


const API = axios.create({ baseURL: 'https://fakestoreapi.com' });


export const fetchProducts = () => API.get('/products').then((r) => r.data);
export const fetchProductById = (id) => API.get(`/products/${id}`).then((r) => r.data);

export const loginRequest = (username, password) =>
API.post('/auth/login', { username, password }).then((r) => r.data);


export default API;