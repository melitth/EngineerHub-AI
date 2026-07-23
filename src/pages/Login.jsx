import { useNavigate } from "react-router-dom";


function Login(){

  const navigate = useNavigate();


  return (

    <div className="auth-page">


      <div className="auth-card">


        <h1>
          ⚙ EngineerHub AI
        </h1>


        <h2>
          Login
        </h2>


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

          Login

        </button>



        <p>

          Don't have an account?

          <span
            onClick={() => navigate("/signup")}
          >

            Signup

          </span>

        </p>


      </div>


    </div>

  );

}


export default Login;