import axios from "axios";

export const getAllemployees = () =>
  axios.get("http://localhost:8080/allemployees");


export const addEmployee = (employee) =>
  axios.post("http://localhost:8080/save", employee);

export const deleteEmployee = (id) =>
  axios.delete("http://localhost:8080/delete/"+id);


export const updateEmployee = (id , emp) =>
  axios.put("http://localhost:8080/update/"+id , emp);
