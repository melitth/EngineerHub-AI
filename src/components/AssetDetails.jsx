function AssetDetails({asset}){


  if(!asset){

    return null;

  }



  return (

    <div className="asset-details">


      <h1>
        {asset.name}
      </h1>


      <p>
        Asset ID: {asset.id}
      </p>



      <div className="details-grid">



        <div className="detail-card">

          <h3>
            Equipment Information
          </h3>


          <p>
            Category: {asset.category}
          </p>


          <p>
            Location: {asset.location}
          </p>


          <p>
            Status: {asset.status}
          </p>


        </div>




        <div className="detail-card">

          <h3>
            Technical Specifications
          </h3>


          <p>
            Manufacturer: Industrial Systems Inc.
          </p>


          <p>
            Power Rating: 15 kW
          </p>


          <p>
            Operating Hours: 8,450 hrs
          </p>


        </div>




        <div className="detail-card">

          <h3>
            Maintenance History
          </h3>


          <p>
            Last Service: {asset.maintenance}
          </p>


          <p>
            Next Inspection: August 15, 2026
          </p>


          <p>
            Repairs Completed: 3
          </p>


        </div>




        <div className="detail-card ai-risk">


          <h3>
            🤖 AI Predictive Analysis
          </h3>



          <p>
            Health Score
          </p>



          <div className="health-bar">


            <div

              className="health-progress"

              style={{
                width:`${asset.health}%`
              }}

            >

              {asset.health}%

            </div>


          </div>



          <p className="risk-text">

            Risk Level:

            <span className={
              asset.risk === "Low"
              ? "risk-low"
              : "risk-medium"
            }>

              {asset.risk}

            </span>

          </p>



          <p>

            Recommendation:

          </p>


          <strong>

            {asset.recommendation}

          </strong>



        </div>



      </div>


    </div>

  );

}


export default AssetDetails;