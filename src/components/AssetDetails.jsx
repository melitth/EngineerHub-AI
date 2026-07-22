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
            🤖 AI Risk Assessment
          </h3>


          <p>
            Failure Probability: 12%
          </p>


          <p>
            Efficiency Score: 92%
          </p>


          <p>
            Recommendation: Continue operation
          </p>


        </div>



      </div>


    </div>

  );

}


export default AssetDetails;