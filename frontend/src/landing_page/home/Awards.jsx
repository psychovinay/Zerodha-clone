import React from 'react'

function Awards() {
    return ( 
        <div className="container mt-5">
            <div className="row">
                <div className="col-6 p-5">
                    <img src="assets/largestBroker.svg" alt="" />
                </div>
                <div className="col-6 p-5 mt-3">
                    <h1>Largest stock broker in India</h1>
                    <p className='mb-5'>2+ Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deserunt, sit.</p>
                    <div className="row mt-5">
                        <div className="col-6">
                            <ul>
                                 <li><p>Stocks</p></li>
                                 <li><p>Futures and options</p></li>
                                 <li><p>Derivatives</p></li>

                             </ul>

                        </div>
                        <div className="col-6">
                            <ul>
                                 <li><p>Stocks and IPOs</p></li>
                                 <li><p> Direct mutual funds</p></li>
                                 <li><p>Bonds</p></li>

                             </ul>

                        </div>
                    </div>
                    <img style={{width:"90%"}} src="assets\pressLogos.png" alt="" />
                    
                </div>
            </div>
        </div>
     );
}

export default Awards;