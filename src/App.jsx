import {useState} from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./components/Dashboard";
import AssetTable from "./components/AssetTable";
import AnalyticsChart from "./components/AnalyticsChart";
import AIAssistant from "./components/AIAssistant";
import LandingPage from "./components/LandingPage";
import Settings from "./components/Settings";

import "./index.css";


function App(){


  const [page,setPage] = useState("Dashboard");

  const [started,setStarted] = useState(false);



  if(!started){

    return (

      <LandingPage 
        enterApp={()=>setStarted(true)}
      />

    );

  }



  return (

    <div className="app">


      <Sidebar
        setPage={setPage}
        page={page}
      />



      <main className="main">


        <Navbar />



        {
          page === "Dashboard" && <Dashboard />
        }


        {
          page === "Assets" &&

          <div className="dashboard">

            <AssetTable />

          </div>

        }



        {
          page === "Analytics" &&

          <div className="dashboard">

            <AnalyticsChart />

          </div>

        }



        {
          page === "AI Assistant" &&

          <div className="dashboard">

            <AIAssistant />

          </div>

        }



        {
          page === "Settings" && <Settings />
        }



      </main>


    </div>

  );

}


export default App;