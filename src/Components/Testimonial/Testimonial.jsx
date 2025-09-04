import React from 'react'
import "./Testimonial.scss"

const Testimonial = () => {
    return (
        <div className="test">
            <div className="test__wrapper">
                <h2>Testimonial</h2>
                <h1>What Say Our Students</h1>
                <div className="test-card">
                    <div className="card">
                        <i class="fa-solid fa-quote-left"></i>
                        <p>Dolor eirmod diam stet kasd sed. Aliqu rebum est eos. Rebum elitr dolore et eos labore, stet justo sed est sed. Diam sed sed dolor stet amet eirmod eos labore diam</p>
                        <div className="img1"></div>
                        <h1 className='h1'>Client Name</h1>
                        <h3>Profession</h3>
                    </div>
                    <hr />
                    <div className="card">
                        <i class="fa-solid fa-quote-left"></i>
                        <p>Dolor eirmod diam stet kasd sed. Aliqu rebum est eos. Rebum elitr dolore et eos labore, stet justo sed est sed. Diam sed sed dolor stet amet eirmod eos labore diam</p>
                        <div className="img2"></div>
                        <h1 className='h1'>Client Name</h1>
                        <h3>Profession</h3>
                    </div>
                    <hr />
                    <div className="card">
                        <i class="fa-solid fa-quote-left"></i>
                        <p>Dolor eirmod diam stet kasd sed. Aliqu rebum est eos. Rebum elitr dolore et eos labore, stet justo sed est sed. Diam sed sed dolor stet amet eirmod eos labore diam</p>
                        <div className="img3"></div>
                        <h1 className='h1'>Client Name</h1>
                        <h3>Profession</h3>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Testimonial