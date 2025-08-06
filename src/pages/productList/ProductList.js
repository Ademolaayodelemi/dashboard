import "./productList.css";
import { DataGrid } from '@material-ui/data-grid';
import { DeleteOutline } from '@material-ui/icons';
import { productRows } from '../../dummyData';
import { Link } from 'react-router-dom';
import { useState } from "react";

const ProductList = () => {

  const [data, setData] = useState(productRows);

  const handleDelete = (id) => {
    const newData = data.filter(item => item.id !== id);
    setData(newData);
  };

  const columns = [
    //Here the "field" (id, email, status, transaction) are declared before use.
    // The data that will be diplayed under "field" (id, email, status, transaction) is generated from "userRows" in the "dummyData".
    { 
      field: 'id', 
      headerName:'ID', 
      width: 90 },
    { 
      field: 'product', 
      // The data that will be diplayed under this field (product) is generated through the "row" in the myParams object.
      headerName: 'Product', 
      width: 200, 
      // by using the below(renderCell: (myParams)) you can make one field to render more than one info.
      renderCell: (myParams) => { // myParams is an object holding alot of data. Use console.log(myParams) OR console.log(myParams.row) to see what is inside.
        // console.log(myParams);
        return (
          <div className="productListItem">
          <img className="productListImg" src={myParams.row.img} alt="" />
          {myParams.row.name}
        </div>
      )
    }},
    { 
      field: 'stock', 
      headerName: 'Stock', 
      width: 200 
    },

    {
      field: 'status',
      headerName: 'Status',
      width: 120,
    },
    {
      field: 'price',
      headerName: 'Price',
      width: 160,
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
          <Link to={"/products/"+myParams.row.id}>
            <button className="productListEdit">Edit</button>
          </Link>
          <DeleteOutline className="productListDelete" onClick={ () => handleDelete(myParams.row.id)}/>
        </>
      )
    }
  }
  ];

  return (
    <div className='productList'>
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

export default ProductList
