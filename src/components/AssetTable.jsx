import { useState } from "react";


function AssetTable({setSelectedAsset}){


  const [search,setSearch] = useState("");

  const [filter,setFilter] = useState("All");



  const assets = [

    {
      id:"ENG-001",
      name:"CNC Milling Machine",
      category:"Manufacturing",
      location:"Plant A",
      status:"Operational",
      maintenance:"July 10, 2026",
      health:92,
      risk:"Low",
      recommendation:"Continue operation"
    },


    {
      id:"ENG-002",
      name:"Hydraulic Press",
      category:"Production",
      location:"Plant B",
      status:"Maintenance",
      maintenance:"July 18, 2026",
      health:65,
      risk:"Medium",
      recommendation:"Schedule inspection"
    },


    {
      id:"ENG-003",
      name:"Robotic Arm",
      category:"Automation",
      location:"Assembly Line",
      status:"Operational",
      maintenance:"June 25, 2026",
      health:96,
      risk:"Low",
      recommendation:"Operating normally"
    },


    {
      id:"ENG-004",
      name:"HVAC System",
      category:"Facility",
      location:"Building 2",
      status:"Inspection",
      maintenance:"July 22, 2026",
      health:74,
      risk:"Medium",
      recommendation:"Check cooling efficiency"
    }

  ];



  const filteredAssets = assets.filter((asset)=>{


    const matchesSearch =

      asset.name
      .toLowerCase()
      .includes(search.toLowerCase());



    const matchesFilter =

      filter === "All" ||
      asset.status === filter;



    return matchesSearch && matchesFilter;


  });



  return (

    <div className="asset-section">


      <h2>
        Engineering Assets
      </h2>



      <div className="asset-controls">


        <input

          type="text"

          placeholder="Search assets..."

          value={search}

          onChange={(e)=>setSearch(e.target.value)}

        />



        <select

          value={filter}

          onChange={(e)=>setFilter(e.target.value)}

        >

          <option>
            All
          </option>

          <option>
            Operational
          </option>

          <option>
            Maintenance
          </option>

          <option>
            Inspection
          </option>


        </select>


      </div>




      <table>


        <thead>

          <tr>

            <th>ID</th>

            <th>Asset</th>

            <th>Category</th>

            <th>Location</th>

            <th>Status</th>

            <th>AI Health</th>

          </tr>

        </thead>




        <tbody>


        {

          filteredAssets.map((asset,index)=>(


            <tr

              key={index}

              onClick={()=>setSelectedAsset(asset)}

              className="asset-row"

            >


              <td>
                {asset.id}
              </td>


              <td>
                {asset.name}
              </td>


              <td>
                {asset.category}
              </td>


              <td>
                {asset.location}
              </td>


              <td>

                <span className="status">

                  {asset.status}

                </span>

              </td>


              <td>

                {asset.health}%


              </td>


            </tr>


          ))

        }


        </tbody>


      </table>


    </div>

  );

}


export default AssetTable;