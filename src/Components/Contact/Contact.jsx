import React from 'react'
import { Link } from 'react-router-dom'
import Footer from '../Footer/Footer'
import './Contact.scss'
import OurBlog from '../OurBlog/OurBlog'

const Contact = () => {
    return (
        <>
            <div className="contact1">
                <div className="contact">
                    <div className="contact__wrapper">
                        <h1>Contact</h1>
                        <h2><Link to="/">Home >> </Link> Contact</h2>
                    </div>
                </div>
            </div>
            <br /><br /><br />
            <OurBlog />
            <br />
            <Footer />
        </>
    )
}

export default Contact