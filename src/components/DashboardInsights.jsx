function DashboardInsights({selectedCard}){


  if(!selectedCard){

    return (

      <div className="insight-panel empty">

        <h2>
          📊 Engineering Intelligence
        </h2>

        <p>
          Select a dashboard metric to view AI analysis.
        </p>

      </div>

    );

  }



  const data = {


    "Total Assets":{

      risk:"Low",

      health:"89%",

      recommendation:
      "Most assets are operating normally. Continue scheduled inspections."

    },


    "Active Projects":{

      risk:"Medium",

      health:"76%",

      recommendation:
      "Monitor project timelines and resource allocation."

    },


    "Maintenance Alerts":{

      risk:"High",

      health:"65%",

      recommendation:
      "Hydraulic Press and CNC equipment require inspection within 14 days."

    },


    "AI Recommendations":{

      risk:"Medium",

      health:"82%",

      recommendation:
      "Energy optimization opportunities detected across multiple assets."

    }

  };



  const info=data[selectedCard];



  return (

    <div className="insight-panel">


      <h2>
        🤖 {selectedCard}
      </h2>


      <div className="metric">

        <h3>
          Equipment Health
        </h3>

        <strong>
          {info.health}
        </strong>

      </div>



      <div className="metric">

        <h3>
          Risk Level
        </h3>


        <strong>
          {info.risk}
        </strong>

      </div>




      <div className="recommendation-box">


        <h3>
          AI Recommendation
        </h3>


        <p>
          {info.recommendation}
        </p>


      </div>



    </div>

  );

}


export default DashboardInsights;