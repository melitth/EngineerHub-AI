function Settings(){

  return (

    <div className="dashboard">


      <h1>
        ⚙ Settings
      </h1>


      <p>
        Manage EngineerHub AI preferences
      </p>



      <div className="settings-card">


        <h3>
          System Configuration
        </h3>


        <p>
          AI Model: Engineering Assistant v1.0
        </p>


        <p>
          Data Refresh: Every 24 hours
        </p>


        <p>
          Notifications: Enabled
        </p>


      </div>



      <div className="settings-card">


        <h3>
          User Preferences
        </h3>


        <p>
          Theme: Professional Dark/Light Mode
        </p>


        <p>
          Dashboard Layout: Default
        </p>


      </div>


    </div>

  );

}


export default Settings;