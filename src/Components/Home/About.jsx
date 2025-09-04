import React from 'react'
import Section from '../Section/Section'
import './About.scss'
import SingUp from '../SingUp/SingUp'
import Testimonial from '../Testimonial/Testimonial'
import Footer from '../Footer/Footer'
import { Link } from 'react-router-dom'

const About = () => {
    return (
        <>
            <div className="about1">
                <div className="about">
                    <div className="about__wrapper">
                        <h1>About</h1>
                        <h2><Link to="/">Home >> </Link> About</h2>
                    </div>
                </div>
            </div>
            <Section />
            <SingUp />
            <br /><br /><br /><br /><br />
            <Testimonial />
            <br /><br /><br /><br /><br /><br /><br />
            <Footer />
        </>
    )
}

export default About