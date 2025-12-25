import React from 'react'

function Stats() {
    return ( 
        <div className="container p-3">
            <div className="row p-5">
                <div className="col-6">
                    <h1 className='fs-2 mb-5'>Trust with confidence</h1>

                    <h2 className='fs-4'>Customer-first always</h2>
                    <p className='text-muted'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Assumenda reiciendis illo voluptates esse minima dolore eius distinctio saepe. Accusantium, facere.</p>
                    
                    <h2 className='fs-4'>No spam or gimmicks</h2>
                    <p className='text-muted'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Assumenda reiciendis illo voluptates esse minima dolore eius distinctio saepe. Accusantium, facere.</p>
                    
                    <h2 className='fs-4'>The Zerodha universe</h2>
                    <p className='text-muted'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Assumenda reiciendis illo voluptates esse minima dolore eius distinctio saepe. Accusantium, facere.</p>
                    
                    <h2 className='fs-4'>DO better with memory</h2>
                    <p className='text-muted'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Assumenda reiciendis illo voluptates esse minima dolore eius distinctio saepe. Accusantium, facere.</p>
                    
                </div>
                <div className="col-6 text-center">
                    <img style={{width:"80%", height:"85%"}} src="assets/ecosystem.png" alt="ecosystem" />
                    <div>
                        <a  href="">Explore our product<i class="fa-solid fa-arrow-right"></i></a>&nbsp;&nbsp;&nbsp;&nbsp;
                        <a href="">Try kite demo<i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Stats;