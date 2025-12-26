import React from 'react'

const TableComponent = ({employees , deleteId , onEdit}) => {
  return (
    <div>
       <table border="2">
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>SALARY</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.salary}</td>
              <td>
                <button onClick={() => onEdit(emp)}>Edit</button>

                <button onClick={() => deleteId(emp.id)}>Delete</button>
              </td>
             
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TableComponent
