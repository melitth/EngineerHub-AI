function AssetTable({setSelectedAsset}){


  const assets = [

    {
      id:"ENG-001",
      name:"CNC Milling Machine",
      category:"Manufacturing",
      location:"Plant A",
      status:"Operational",
      maintenance:"July 10, 2026"
    },


    {
      id:"ENG-002",
      name:"Hydraulic Press",
      category:"Production",
      location:"Plant B",
      status:"Maintenance",
      maintenance:"July 18, 2026"
    },


    {
      id:"ENG-003",
      name:"Robotic Arm",
      category:"Automation",
      location:"Assembly Line",
      status:"Operational",
      maintenance:"June 25, 2026"
    },


    {
      id:"ENG-004",
      name:"HVAC System",
      category:"Facility",
      location:"Building 2",
      status:"Inspection",
      maintenance:"July 22, 2026"
    }

  ];



  return (

    <div className="asset-section">


      <h2>
        Engineering Assets
      </h2>



      <table>


        <thead>

          <tr>

            <th>ID</th>
            <th>Asset</th>
            <th>Category</th>
            <th>Location</th>
            <th>Status</th>
            <th>Maintenance</th>

          </tr>

        </thead>



        <tbody>


        {
          assets.map((asset,index)=>(

            <tr
              key={index}
              onClick={()=>setSelectedAsset(asset)}
              className="asset-row"
            >

              <td>{asset.id}</td>

              <td>{asset.name}</td>

              <td>{asset.category}</td>

              <td>{asset.location}</td>

              <td>

                <span className="status">
                  {asset.status}
                </span>

              </td>

              <td>{asset.maintenance}</td>


            </tr>

          ))
        }


        </tbody>


      </table>


    </div>

  );

}


export default AssetTable;