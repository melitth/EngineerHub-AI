import { useState } from "react";


function Notifications(){


  const [open,setOpen] = useState(false);


  const notifications = [

    {
      title:"Maintenance Alert",
      message:"Hydraulic Press #04 requires inspection within 14 days."
    },

    {
      title:"AI Recommendation",
      message:"Energy optimization opportunity detected."
    },

    {
      title:"System Update",
      message:"Asset monitoring data refreshed."
    }

  ];



  return (

    <div className="notification-container">


      <button

        className="notification-button"

        onClick={() =>
          setOpen(!open)
        }

      >

        🔔

        <span>
          {notifications.length}
        </span>

      </button>




      {
        open && (

          <div className="notification-panel">


            <h3>
              Notifications
            </h3>



            {
              notifications.map((item,index)=>(


                <div

                  key={index}

                  className="notification-item"

                >

                  <strong>
                    {item.title}
                  </strong>


                  <p>
                    {item.message}
                  </p>


                </div>


              ))

            }


          </div>

        )

      }


    </div>

  );

}


export default Notifications;