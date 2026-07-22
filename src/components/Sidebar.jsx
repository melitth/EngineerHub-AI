function Sidebar(){

  return (

    <aside className="sidebar">

      <div className="logo">

        <h2>
          ⚙ EngineerHub AI
        </h2>

        <p>
          Engineering Intelligence
        </p>

      </div>


      <nav>


        <div className="menu-item active">
          📊 Dashboard
        </div>


        <div className="menu-item">
          🏭 Assets
        </div>


        <div className="menu-item">
          📈 Analytics
        </div>


        <div className="menu-item">
          🤖 AI Assistant
        </div>


        <div className="menu-item">
          ⚙ Settings
        </div>


      </nav>


    </aside>

  );

}


export default Sidebar;