import React from 'react'

function Education() {
    return ( 
       <div className="container mt-5">
            <div class="row">
                <div className="col-6">
                    <img src="assets/education.svg" alt="" />
                </div>
                
                <div className="col-6">
                    <h1 className='mb-3 fs-2'>Free and open market education</h1>
                    <p className='mb-3'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veritatis, dolorem.</p>
                    <a className='mb-3' href="">Versity<i class="fa-solid fa-arrow-right"></i></a>
                   
                    <p className='mt-3'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veritatis, dolorem.</p>
                    <a href="">TradingQ&A<i class="fa-solid fa-arrow-right"></i></a>

                </div>
                
                
            </div>
        </div>
     );
}

export default Education;