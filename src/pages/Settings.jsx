function Settings(){

  return (

    <div className="page">

      <h1>
        ⚙ Settings
      </h1>


      <p>
        Manage your EngineerHub AI preferences and account settings.
      </p>


      <div className="settings-panel">


        <h2>
          User Preferences
        </h2>


        <label>
          Account Name
        </label>

        <input
          value="Engineering User"
          readOnly
        />


        <label>
          Notifications
        </label>


        <select>

          <option>
            Enabled
          </option>

          <option>
            Disabled
          </option>

        </select>



        <label>
          AI Recommendations
        </label>


        <select>

          <option>
            Enabled
          </option>

          <option>
            Disabled
          </option>

        </select>



        <button>
          Save Settings
        </button>


      </div>


    </div>

  );

}


export default Settings;