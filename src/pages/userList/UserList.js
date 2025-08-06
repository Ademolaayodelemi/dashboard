import "./userList.css";
import { DataGrid } from '@material-ui/data-grid';
import { DeleteOutline } from '@material-ui/icons';
import { userRows } from '../../dummyData';
import { Link } from 'react-router-dom';
import { useState } from "react";


const UserList = () => {
  const [data, setData] = useState(userRows);

  const handleDelete = (id) => {
    const newData = data.filter(item => item.id !== id);
    setData(newData);
  };

  const columns = [
    //Here the "field" (id, email, status, transaction) are declared before use.
    // The data that will be diplayed under "field" (id, email, status, transaction) is generated from "userRows" in the "dummyData".
    // Note: if the headerName property is not declared, the field value (e.g 'id' instead of 'ID', 'transaction' instead of 'Transaction Volume' etc.) will be used as the header name.

    { 
      field: 'id', 
      headerName:'ID', 
      width: 90 },
    { 
      field: 'user', 
      // The data that will be diplayed under this field (user) is generated through the "row" in the myParams object.
      headerName: 'User', 
      width: 200, 
      // by using the below(renderCell: (myParams)) you can make one field to render more than one info.
      renderCell: (myParams) => { // myParams is an object holding alot of data. Use console.log(myParams) OR console.log(myParams.row) to see what is inside.
        // console.log(myParams);
        return (
          <div className="userListUser">
          <img className="userListImg" src={myParams.row.avatar} alt="" />
          {myParams.row.username}
        </div>
      )
    }},
    { 
      field: 'email', 
      headerName: 'Email', 
      width: 200 
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
    },
    {
      field: 'transaction',
      headerName: 'Transaction Volume',
      width: 200,
    },
    
    { 
      field: 'action', 
      // The data that will be diplayed under this field (action) is generated through the "row" in the params object.
      headerName: 'Action', 
      width: 150, 
      // by using the below(renderCell: (myParams)) you can make one field to render more than one info.
      renderCell: (myParams) => { // myParams is an object holding alot of data. Use console.log(myParams) OR console.log(myParams.row) to see what is inside.
        // console.log(myParams);
      return (
        <>
          <Link to={"/users/"+myParams.row.id}>
            <button className="userListEdit">Edit</button>
          </Link>
          <DeleteOutline className="userListDelete" onClick={ () => handleDelete(myParams.row.id)}/>
        </>
      )
    }
  }
  ];
  return (
    <div className="userList">
      <DataGrid
        rows={data}
        columns={columns}
        disableSelectionOnClick
        checkboxSelection
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 5 },
          },
        }}
        pageSizeOptions={[5, 10]}
        pageSize={6}
      />
    </div>
  )
}

export default UserList
