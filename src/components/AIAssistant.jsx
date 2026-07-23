import { useState } from "react";


function AIAssistant(){

  const [messages,setMessages] = useState([

    {
      sender:"ai",
      text:"Hello! I am EngineerHub AI. Ask me about asset health, maintenance, or optimization."
    }

  ]);

  const [input,setInput] = useState("");



  const generateResponse = (question)=>{

    const text = question.toLowerCase();


    if(text.includes("risk") || text.includes("failure")){

      return "⚠ Hydraulic Press #04 has the highest predicted risk. Failure probability is 18%. Recommended action: schedule preventive inspection within 14 days.";

    }


    if(text.includes("energy") || text.includes("saving")){

      return "⚡ AI detected energy optimization opportunities. Recommended actions: reduce CNC idle time, optimize HVAC schedules, and monitor high-consumption equipment. Estimated improvement: 18%.";

    }


    if(text.includes("maintenance")){

      return "🔧 Current analysis shows 7 assets require attention. Priority equipment: Hydraulic Press #04 and CNC Milling Unit #12.";

    }


    return "🤖 I analyzed the engineering data. Current equipment health is stable. Try asking about risk, maintenance, or energy optimization.";

  };



  function sendMessage(){


    if(!input.trim()) return;



    const userMessage = {

      sender:"user",

      text:input

    };



    const aiMessage = {

      sender:"ai",

      text:generateResponse(input)

    };



    setMessages([

      ...messages,

      userMessage,
      aiMessage

    ]);



    setInput("");

  }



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



      <div className="chat-box">


        {
          messages.map((message,index)=>(


            <div

              key={index}

              className={
                message.sender === "ai"
                ? "ai-message"
                : "user-message"
              }

            >

              {message.text}


            </div>


          ))

        }


      </div>



      <div className="chat-input">


        <input

          value={input}

          onChange={(e)=>
            setInput(e.target.value)
          }

          onKeyDown={(e)=>{

            if(e.key==="Enter"){
              sendMessage();
            }

          }}

          placeholder="Ask about equipment..."

        />


        <button onClick={sendMessage}>

          Send

        </button>


      </div>



      <div className="quick-buttons">


        <button onClick={()=>setInput("Which machine has highest risk?")}>
          Highest Risk
        </button>


        <button onClick={()=>setInput("Show maintenance alerts")}>
          Maintenance
        </button>


        <button onClick={()=>setInput("How can we save energy?")}>
          Energy Saving
        </button>


      </div>



    </div>

  );

}


export default AIAssistant;