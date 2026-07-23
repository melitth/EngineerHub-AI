import { useNavigate } from "react-router-dom";

import Notifications from "./Notifications";


function Navbar(){

  const navigate = useNavigate();


  return (

    <nav className="navbar">


      <div className="navbar-brand">

        <h2>
          ⚙ EngineerHub AI
        </h2>

      </div>



      <div className="navbar-right">


        <Notifications />


        <button

          className="nav-button"

          onClick={() => navigate("/login")}

        >

          Login

        </button>



        <button

          className="nav-button"

          onClick={() => navigate("/signup")}

        >

          Signup

        </button>


      </div>


    </nav>

  );

}


export default Navbar;