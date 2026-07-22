function AIAssistant(){

  const recommendations = [

    "CNC Milling Machine may require preventive maintenance within 14 days.",

    "Hydraulic Press efficiency dropped by 8% this month.",

    "Robotic Arm operating temperature is within normal range.",

    "Energy consumption optimization opportunity detected."

  ];


  return (

    <div className="ai-section">


      <div className="ai-header">

        <h2>
          🤖 EngineerHub AI Assistant
        </h2>

        <p>
          Intelligent engineering recommendations
        </p>

      </div>



      <div className="recommendations">


        {
          recommendations.map((item,index)=>(

            <div 
              className="recommendation"
              key={index}
            >

              <span>
                AI
              </span>

              <p>
                {item}
              </p>

            </div>

          ))
        }


      </div>


    </div>

  );

}


export default AIAssistant;