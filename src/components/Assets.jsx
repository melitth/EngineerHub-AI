import { useState } from "react";


function Assets(){

  const [selected,setSelected] = useState(null);


  const machines = [

    {
      name:"CNC Milling Machine #01",
      status:"Operational",
      health:"98%",
      maintenance:"14 days"
    },

    {
      name:"Hydraulic Press #04",
      status:"Warning",
      health:"82%",
      maintenance:"5 days"
    },

    {
      name:"Robotic Arm #12",
      status:"Operational",
      health:"96%",
      maintenance:"30 days"
    },

    {
      name:"Industrial Compressor #02",
      status:"Critical",
      health:"65%",
      maintenance:"2 days"
    }

  ];



  return (

    <div className="page">


      <h1>
        🏭 Asset Management
      </h1>


      <p>
        Monitor engineering equipment, machines, and operational status.
      </p>



      <div className="asset-table">


        <div className="asset-header">

          <span>Machine</span>
          <span>Status</span>
          <span>Health</span>
          <span>Maintenance</span>

        </div>



        {
          machines.map((machine,index)=>(

            <div

              className="asset-row"

              key={index}

              onClick={() => setSelected(machine)}

            >

              <span>
                {machine.name}
              </span>


              <span>
                {machine.status}
              </span>


              <span>
                {machine.health}
              </span>


              <span>
                {machine.maintenance}
              </span>


            </div>

          ))
        }


      </div>




      {
        selected && (

          <div className="asset-detail">


            <h2>
              {selected.name}
            </h2>


            <p>
              Status: {selected.status}
            </p>


            <p>
              Machine Health: {selected.health}
            </p>


            <p>
              Next Maintenance: {selected.maintenance}
            </p>


          </div>

        )
      }



    </div>

  );

}


export default Assets;