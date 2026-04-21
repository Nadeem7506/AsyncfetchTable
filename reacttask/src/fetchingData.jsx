// import { p, td, tr } from "motion/react-client";
import React, { useEffect, useState } from "react";

const FetchingData = () => {
  const [newData, setNewData] = useState([
    
  ]);
  const [Inputdata, setInputdata] = useState("")
console.log("Inputdata",Inputdata);
const [search, setSearch] = useState([])

  async function fetchData() {
    let Api = "https://jsonplaceholder.typicode.com/users";

    let res = await fetch(Api);
    let data = await res.json();
    console.log(res);

    console.log(data);
    setNewData(data);
  }

  useEffect(() => {
    console.log("inside useeffect");

    fetchData();
  }, []);
  function inputHandler(e) {
    setSearch(e.target.value.toLowerCase())
      }
      let filteredData=  newData.filter((el) => {
         return el.name.toLowerCase().includes(search)
        })
     return (
    <>
      <h1>Fetching dataTable task</h1>
      <div>
        <input type="text" placeholder="Enter By Name"onChange={inputHandler} value={search} />
        <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
          </tr>
</thead>

      
          {filteredData
          .map((user,id) => {
            console.log(user);

            return(
            <tr key={id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              {/* <td>{user.email}</td> */}
            </tr>
             )
          
          })}

          {

          }
                  </table>

        
      </div>
    </>
  );
};

export default FetchingData;
