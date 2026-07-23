import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";


import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import LandingPage from "./components/LandingPage";
import Dashboard from "./components/Dashboard";


import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Assets from "./pages/Assets";
import AIPage from "./pages/AIPage";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";



function Layout({children}){


  return (

    <div className="app-layout">


      <Sidebar />


      <div className="main-content">


        <Navbar />


        {children}


      </div>


    </div>

  );

}




function LandingWrapper(){


  const navigate = useNavigate();


  return (

    <LandingPage

      enterApp={() => navigate("/dashboard")}

    />

  );

}




function App(){


  return (

    <BrowserRouter>


      <Routes>



        {/* MAIN LANDING PAGE */}

        <Route

          path="/"

          element={<LandingWrapper />}

        />



        {/* LOGIN */}

        <Route

          path="/login"

          element={<Login />}

        />



        {/* SIGNUP */}

        <Route

          path="/signup"

          element={<Signup />}

        />



        {/* DASHBOARD */}

        <Route

          path="/dashboard"

          element={

            <Layout>

              <Dashboard />

            </Layout>

          }

        />



        {/* ASSETS */}

        <Route

          path="/assets"

          element={

            <Layout>

              <Assets />

            </Layout>

          }

        />



        {/* AI PAGE */}

        <Route

          path="/ai"

          element={

            <Layout>

              <AIPage />

            </Layout>

          }

        />



        {/* ANALYTICS */}

        <Route

          path="/analytics"

          element={

            <Layout>

              <Analytics />

            </Layout>

          }

        />



        {/* SETTINGS */}

        <Route

          path="/settings"

          element={

            <Layout>

              <Settings />

            </Layout>

          }

        />



        {/* UNKNOWN PAGE */}

        <Route

          path="*"

          element={

            <LandingWrapper />

          }

        />



      </Routes>


    </BrowserRouter>

  );

}



export default App;