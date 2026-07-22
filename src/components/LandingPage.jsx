function LandingPage({enterApp}){


  return (

    <div className="landing">


      <div className="landing-content">


        <h1>
          EngineerHub AI
        </h1>


        <h2>
          Intelligent Engineering Management Platform
        </h2>


        <p>

          Monitor industrial assets, analyze performance,
          and use AI-powered insights to improve engineering decisions.

        </p>



        <button onClick={enterApp}>

          Launch Dashboard

        </button>


      </div>


    </div>

  );

}


export default LandingPage;