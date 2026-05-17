function Content({sno,title,msg}) {
    return (
        <div className="actual-card m-3">
            <div className="card-inner">
                <div className="card pt-5 pb-5 bg-white rounded-4 shadow border-0 front-side" style={{ width: "18rem" }}>
                <div className="row mt-3  mb-2" >
                    <div className="col-4" ></div>
                    <h2 className="index_number rounded-3">{sno}</h2>
                </div>
                <div className="card-body">
                    <h5 className="card-title d-flex justify-content-center align-items-center" style={{height:"40px"}}><b style={{fontWeight:"900",textAlign:"center"}}>{title}</b></h5>

                    <div className="card-text mb-4 row mt-4 d-flex justify-content-center align-items-center">
                        <div className="filler col-4"></div><div className="col-5" style={{fontSize:"12px", fontWeight:"bold",color:"#22c55e"}}>Flip To Learn</div>
                    </div>

                    
                </div>
            </div>
            <div className="card pt-5 pb-5 bg-white rounded-4 shadow border-0 back-side" style={{ width: "18rem" }}>
                
                <div className="card-body">
                   
                    <h5 className="card-title d-flex justify-content-center align-items-center" style={{height:"40px"}}><b style={{fontWeight:"900",textAlign:"center"}}>{title}</b></h5>

                    <p class="card-text p-2 text-center">{msg}</p>
                    <a href="#" class="btn btn-success text-center rounded-5 mx-auto  d-flex justify-content-center align-items-center" style={{width:"fit-content"}}>Explore Module</a>

                    
                </div>
            </div>
            </div>

        </div>
        
    );
}

export default Content;