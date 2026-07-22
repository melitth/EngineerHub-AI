import { useState } from "react";


function AIAssistant(){


  const [message,setMessage] = useState("");

  const [chat,setChat] = useState([

    {
      sender:"AI",
      text:"Hello! I am EngineerHub AI. Ask me about your machines, maintenance, or asset risks."
    }

  ]);




  const recommendations = [

    "CNC Milling Machine may require preventive maintenance within 14 days.",

    "Hydraulic Press efficiency dropped by 8% this month.",

    "Robotic Arm operating temperature is within normal range.",

    "Energy consumption optimization opportunity detected."

  ];




  function sendMessage(){


    if(message.trim()==="") return;



    const userMessage = {

      sender:"User",

      text:message

    };



    let aiResponse = 
      "I analyzed the request. Recommended action: inspect equipment data and review maintenance history.";



    if(message.toLowerCase().includes("cnc")){

      aiResponse =
      "CNC Milling Machine analysis: Health Score 92%. Risk Level: Low. Continue operation and perform routine lubrication checks.";

    }


    else if(message.toLowerCase().includes("hydraulic")){


      aiResponse =
      "Hydraulic Press analysis: Health Score 65%. Risk Level: Medium. Schedule pressure inspection.";

    }


    else if(message.toLowerCase().includes("robot")){


      aiResponse =
      "Robotic Arm analysis: Health Score 96%. Risk Level: Low. System operating normally.";

    }



    setChat([

      ...chat,

      userMessage,

      {
        sender:"AI",
        text:aiResponse
      }

    ]);



    setMessage("");

  }





  return (

    <div className="ai-section">


      <div className="ai-header">


        <h2>
          🤖 EngineerHub AI Assistant
        </h2>


        <p>
          Intelligent engineering recommendations and predictive maintenance analysis
        </p>


      </div>





      <div className="ai-chat">


        {
          chat.map((item,index)=>(


            <div 
              key={index}
              className={
                item.sender==="AI"
                ? "ai-message"
                : "user-message"
              }
            >

              <b>
                {item.sender}:
              </b>


              <p>
                {item.text}
              </p>


            </div>


          ))
        }


      </div>





      <div className="ai-input">


        <input

          type="text"

          placeholder="Ask about an asset..."

          value={message}

          onChange={(e)=>setMessage(e.target.value)}

          onKeyDown={(e)=>{

            if(e.key==="Enter"){

              sendMessage();

            }

          }}

        />



        <button onClick={sendMessage}>

          Send

        </button>


      </div>





      <h3 className="recommendation-title">

        💡 Current Engineering Recommendations

      </h3>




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