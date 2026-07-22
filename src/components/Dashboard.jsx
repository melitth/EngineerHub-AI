import AssetTable from "./AssetTable";
import AIAssistant from "./AIAssistant";
import AnalyticsChart from "./AnalyticsChart";


function Dashboard(){

  const cards = [

    {
      title:"Total Assets",
      value:"248",
      description:"Tracked engineering assets"
    },

    {
      title:"Active Projects",
      value:"18",
      description:"Currently running projects"
    },

    {
      title:"Maintenance Alerts",
      value:"7",
      description:"Require attention"
    },

    {
      title:"AI Recommendations",
      value:"12",
      description:"Optimization suggestions"
    }

  ];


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
              className="card"
              key={index}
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



      <AssetTable />


      <AnalyticsChart />


      <AIAssistant />


    </div>

  );

}


export default Dashboard;