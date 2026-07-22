import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";


function AnalyticsChart(){

  const maintenanceData = [

    {
      month:"Jan",
      repairs:4
    },

    {
      month:"Feb",
      repairs:7
    },

    {
      month:"Mar",
      repairs:3
    },

    {
      month:"Apr",
      repairs:9
    },

    {
      month:"May",
      repairs:5
    },

    {
      month:"Jun",
      repairs:6
    }

  ];


  const performanceData = [

    {
      asset:"CNC",
      efficiency:92
    },

    {
      asset:"Press",
      efficiency:78
    },

    {
      asset:"Robot",
      efficiency:95
    },

    {
      asset:"HVAC",
      efficiency:85
    }

  ];



  return (

    <div className="analytics">


      <h2>
        📊 Engineering Analytics
      </h2>


      <div className="chart-box">


        <h3>
          Maintenance History
        </h3>


        <ResponsiveContainer 
          width="100%" 
          height={300}
        >

          <LineChart data={maintenanceData}>

            <CartesianGrid />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="repairs"
              stroke="#2563eb"
              strokeWidth={3}
            />

          </LineChart>


        </ResponsiveContainer>


      </div>




      <div className="chart-box">


        <h3>
          Asset Efficiency
        </h3>


        <ResponsiveContainer
          width="100%"
          height={300}
        >

          <BarChart data={performanceData}>


            <CartesianGrid />


            <XAxis dataKey="asset" />


            <YAxis />


            <Tooltip />


            <Bar
              dataKey="efficiency"
              fill="#16a34a"
            />


          </BarChart>


        </ResponsiveContainer>


      </div>


    </div>

  );

}


export default AnalyticsChart;