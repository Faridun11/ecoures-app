import React from 'react'
import "./OurBlog.scss"

const OurBlog = () => {
    return (
        <div className="ourblog">
            <div className="ourblog__wrapper">
                <h2>Our Blog</h2>
                <h1>Latest From Our Blog</h1>
                <div className="our-card">
                    <div className="card">
                        <div className="cardd">
                            <div className="text">
                                <p>Lorem elitr magna stet eirmod labore amet labore clita at ut clita</p>
                                <h3>Jan 01, 2050</h3>
                            </div>
                        </div>
                    </div>
                    <div className="card2">
                        <div className="cardd">
                            <div className="text">
                                <p>Lorem elitr magna stet eirmod labore amet labore clita at ut clita</p>
                                <h3>Jan 01, 2050</h3>
                            </div>
                        </div>
                    </div>
                    <div className="card3">
                        <div className="cardd">
                            <div className="text">
                                <p>Lorem elitr magna stet eirmod labore amet labore clita at ut clita</p>
                                <h3>Jan 01, 2050</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OurBlog