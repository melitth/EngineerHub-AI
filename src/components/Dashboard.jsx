import { useState } from "react";


function Dashboard(){


  const [selectedCard,setSelectedCard] = useState(null);



  const cards = [

    {
      title:"Total Assets",
      value:"248",
      description:"Tracked engineering assets",
      details:[
        "CNC Machines: 58",
        "Robotic Systems: 61",
        "Hydraulic Equipment: 42",
        "HVAC Systems: 87"
      ]
    },


    {
      title:"Active Projects",
      value:"18",
      description:"Currently running projects",
      details:[
        "Factory Optimization",
        "Predictive Maintenance",
        "Energy Efficiency Upgrade"
      ]
    },


    {
      title:"Maintenance Alerts",
      value:"7",
      description:"Require attention",
      details:[
        "Hydraulic Press inspection required",
        "CNC lubrication check required",
        "Motor vibration analysis needed"
      ]
    },


    {
      title:"AI Recommendations",
      value:"12",
      description:"Optimization suggestions",
      details:[
        "Reduce machine idle time",
        "Optimize energy consumption",
        "Improve maintenance planning"
      ]
    }

  ];



  const selectedDetails = cards.find(
    (card)=>card.title === selectedCard
  );



  return (

    <div className="dashboard">


      <h1>
        Engineering Overview
      </h1>


      <p>
        AI-powered engineering asset management
      </p>



      <div className="cards">


        {
          cards.map((card,index)=>(

            <div

              key={index}

              className="card"

              onClick={()=>
                setSelectedCard(card.title)
              }

            >

              <h3>
                {card.title}
              </h3>


              <h2>
                {card.value}
              </h2>


              <p>
                {card.description}
              </p>


            </div>

          ))
        }


      </div>




      {
        selectedDetails && (

          <div className="dashboard-insight">


            <h2>
              {selectedDetails.title}
            </h2>


            <p>
              Engineering Analysis
            </p>


            <ul>

              {
                selectedDetails.details.map(
                  (item,index)=>(

                    <li key={index}>
                      {item}
                    </li>

                  )
                )
              }

            </ul>


          </div>

        )
      }



    </div>

  );

}


export default Dashboard;