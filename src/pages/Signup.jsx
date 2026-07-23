import { useNavigate } from "react-router-dom";


function Signup(){

  const navigate = useNavigate();


  return (

    <div className="auth-page">


      <div className="auth-card">


        <h1>
          ⚙ EngineerHub AI
        </h1>


        <h2>
          Create Account
        </h2>



        <input

          type="text"

          placeholder="Full Name"

        />



        <input

          type="email"

          placeholder="Email"

        />



        <input

          type="password"

          placeholder="Password"

        />



        <button

          onClick={() => navigate("/dashboard")}

        >

          Signup

        </button>



        <p>

          Already have an account?


          <span

            onClick={() => navigate("/login")}

          >

            Login

          </span>


        </p>


      </div>


    </div>

  );

}


export default Signup;