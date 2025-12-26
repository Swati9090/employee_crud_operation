import React, { useEffect, useState } from "react";
import { addEmployee, updateEmployee } from "../employeeServices";

const FormComponent = ({onSaved , selectedEmp}) => {
  let [form, setForm] = useState({name: "", salary: "" });

  useEffect(()=>{

    if (selectedEmp) {
      setForm(selectedEmp)
    }
  },[selectedEmp])
  
  const handleChange = (e) => {
    let { name, value } = e.target;

    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedEmp) {
      updateEmployee(form.id , form).then(()=> onSaved())
      .catch((err) => console.log("error occured while updating : " , err))

    } else {
      addEmployee(form)
      .then((res) => {
        onSaved();
        console.log("employee saved..", res);
      })
      .catch((err) => {
        console.log("not saved ", err);
      });
    console.log(form);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} method="post">
 
        Enter Name :{" "}
        <input
          type="text"
          name="name"
          onChange={handleChange}
          value={form.name}
          required
        /> 
        Enter Salary :{" "}
        <input
          type="text"
          name="salary"
          onChange={handleChange}
          value={form.salary}

          required
        />
        <button type="submit">
          {selectedEmp ? "Update Employee " : "Add Employee"}
        </button>
        <button type="reset">Reset</button>
      </form>
    </div>
  );
};

export default FormComponent;
