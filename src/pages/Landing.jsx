import { useNavigate } from "react-router-dom";


function Landing(){


  const navigate = useNavigate();



  return (


    <div className="landing">


      <div className="landing-content">


        <h1>
          ⚙ EngineerHub
        </h1>



        <h2>
          AI-Powered Engineering Asset Management
        </h2>



        <p>

          Monitor engineering assets,
          predict maintenance,
          and optimize operations
          with intelligent AI insights.

        </p>



        <button

          onClick={() => navigate("/dashboard")}

        >

          Launch EngineerHub

        </button>


      </div>


    </div>


  );


}


export default Landing;