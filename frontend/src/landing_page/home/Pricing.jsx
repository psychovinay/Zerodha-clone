import React from 'react'

function Pricing() {
    return ( 
        <div className="container mb-5">
            <div class="row">
                <div className="col-4">
                    <h1 className='mb-3'>Unbeatable pricing</h1>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veritatis, dolorem.</p>
                    <a href="">See pricing<i class="fa-solid fa-arrow-right"></i></a>

                </div>
                <div className="col-2"></div>
                <div className="col-6">
                    <div class="row text-center">
                        <div className="col p-2 border">
                            <h1 className='mb-3'>$0</h1>
                            <p>Free equity delivery and direct mutual funds</p>
                        </div>
                        <div className="col p-2 border">
                             <h1 className='mb-3'>$20</h1>
                             <p>Free equity delivery and direct mutual funds</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Pricing;