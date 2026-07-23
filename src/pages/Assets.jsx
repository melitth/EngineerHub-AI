import { useState } from "react";


function Assets(){

  const [selectedAsset,setSelectedAsset] = useState(null);



  const assets = [

    {
      id:"ENG-001",
      name:"CNC Milling Machine",
      category:"Manufacturing",
      location:"Plant A",
      status:"Operational",
      health:92,
      maintenance:"August 15, 2026"
    },


    {
      id:"ENG-002",
      name:"Hydraulic Press",
      category:"Production",
      location:"Plant B",
      status:"Maintenance",
      health:65,
      maintenance:"July 30, 2026"
    },


    {
      id:"ENG-003",
      name:"Robotic Arm",
      category:"Automation",
      location:"Assembly Line",
      status:"Operational",
      health:96,
      maintenance:"September 5, 2026"
    },


    {
      id:"ENG-004",
      name:"HVAC System",
      category:"Facility",
      location:"Building 2",
      status:"Inspection",
      health:74,
      maintenance:"August 1, 2026"
    }

  ];




  return (

    <div className="page assets-page">


      <h1>
        🏭 Asset Management
      </h1>


      <p>
        Monitor engineering equipment, machine health, and maintenance schedules.
      </p>




      <div className="asset-table-container">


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

            assets.map((asset)=>(


              <tr

                className="asset-row"

                key={asset.id}

                onClick={()=>setSelectedAsset(asset)}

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


                  <span

                    className={
                      `status ${asset.status.toLowerCase()}`
                    }

                  >

                    {asset.status}

                  </span>


                </td>




                <td>


                  <div className="health-container">


                    <div className="health-bar">


                      <div

                        className="health-progress"

                        style={{
                          width:`${asset.health}%`
                        }}

                      >

                      </div>


                    </div>


                    <span>
                      {asset.health}%
                    </span>


                  </div>


                </td>



              </tr>


            ))

          }


          </tbody>


        </table>


      </div>





      {

        selectedAsset && (


          <div className="asset-detail">


            <h2>
              {selectedAsset.name}
            </h2>



            <div className="detail-grid">


              <div>

                <strong>
                  Asset ID
                </strong>

                <p>
                  {selectedAsset.id}
                </p>

              </div>




              <div>

                <strong>
                  Category
                </strong>

                <p>
                  {selectedAsset.category}
                </p>

              </div>




              <div>

                <strong>
                  Location
                </strong>

                <p>
                  {selectedAsset.location}
                </p>

              </div>




              <div>

                <strong>
                  Status
                </strong>

                <p>
                  {selectedAsset.status}
                </p>

              </div>


            </div>




            <hr />



            <h3>
              🤖 AI Predictive Analysis
            </h3>



            <p>
              Health Score: {selectedAsset.health}%
            </p>



            <p>

              Recommendation:

              {
                selectedAsset.health < 70
                ? " Schedule maintenance immediately."
                : " Continue operation. Performance is stable."

              }

            </p>




          </div>


        )

      }



    </div>

  );

}


export default Assets;