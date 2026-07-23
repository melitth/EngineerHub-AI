import { useNavigate } from "react-router-dom";


function Sidebar(){

  const navigate = useNavigate();


  return (

    <aside className="sidebar">


      <h2>
        ⚙ EngineerHub
      </h2>


      <button onClick={() => navigate("/dashboard")}>
        📊 Dashboard
      </button>


      <button onClick={() => navigate("/assets")}>
        🏭 Assets
      </button>


      <button onClick={() => navigate("/ai")}>
        🤖 AI Assistant
      </button>


      <button onClick={() => navigate("/analytics")}>
        📈 Analytics
      </button>


      <button onClick={() => navigate("/settings")}>
        ⚙ Settings
      </button>


    </aside>

  );

}


export default Sidebar;