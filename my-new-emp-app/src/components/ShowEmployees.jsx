import React, { useEffect, useState } from "react";
import { deleteEmployee, getAllemployees } from "../employeeServices";
import TableComponent from "./TableComponent";
import FormComponent from "./FormComponent";

const ShowEmployees = ({ refresh  }) => {
  let [employees, setEmployees] = useState([]);

  let [editEmp , setEditEmp] = useState(null)

 

  const loadEmployees = () => {
    getAllemployees().then((res) => setEmployees(res.data));
  };
 useEffect(() => {
    loadEmployees();
  }, [refresh]);
  const handleDelete = (id) => {
    deleteEmployee(id)
      .then((res) => {
        console.log("data deleted", res);
        loadEmployees();
      })
      .catch((err) => {
        console.log("error : ", err);
      });
  };

  return (
    <div>
      <TableComponent 
      employees={employees} 
      deleteId={handleDelete} 
      onEdit={setEditEmp} />
    
    <br /><br />
    <FormComponent onSaved={loadEmployees} selectedEmp={editEmp}/>
    </div>
  );
};

export default ShowEmployees;
