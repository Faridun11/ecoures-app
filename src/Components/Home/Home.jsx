import React from 'react'
import Aside from '../Aside/Aside'
import Section from '../Section/Section'
import Subjects from '../Subjects/Subjects'
import Courses from '../Courses/Courses'
import SingUp from '../SingUp/SingUp'
import Teachers from '../Teachers/Teachers'
import Testimonial from '../Testimonial/Testimonial'
import OurBlog from '../OurBlog/OurBlog'
import Footer from '../Footer/Footer'
import './Home.scss'

const Home = () => {
    return (
        <>
            <div className="home">
                <Aside />
                <Section />
                <Subjects />
                <Courses />
                <SingUp />
                <Teachers />
                <Testimonial />
                <OurBlog />
                <Footer />
            </div>
        </>
    )
}

export default Home