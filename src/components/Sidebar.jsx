function Sidebar({setPage,page}){


  const menu = [

    "Dashboard",
    "Assets",
    "Analytics",
    "AI Assistant",
    "Settings"

  ];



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


      {
        menu.map((item,index)=>(


          <div

            key={index}

            className={
              page === item 
              ? "menu-item active"
              : "menu-item"
            }


            onClick={()=>setPage(item)}

          >

            {
              item === "Dashboard" && "📊 "
            }

            {
              item === "Assets" && "🏭 "
            }

            {
              item === "Analytics" && "📈 "
            }

            {
              item === "AI Assistant" && "🤖 "
            }

            {
              item === "Settings" && "⚙ "
            }


            {item}


          </div>


        ))
      }


      </nav>


    </aside>

  );

}


export default Sidebar;