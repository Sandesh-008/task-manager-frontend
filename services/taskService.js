import axios from "axios";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/tasks`;

// GET tasks
export const getTasks = () => axios.get(API_URL);

// CREATE task
export const createTask = (data) => axios.post(API_URL, data);

// UPDATE task
export const updateTask = (id, data) =>
  axios.put(`${API_URL}/${id}`, data);

// DELETE task
export const deleteTask = (id) =>
  axios.delete(`${API_URL}/${id}`);