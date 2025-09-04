import React from 'react'
import Footer from '../Footer/Footer'
import { Link } from 'react-router-dom'
import Subjects from '../Subjects/Subjects'
import Courses from '../Courses/Courses'
import './Cours.scss'

const Cours = () => {
    return (
        <>
            <div className="cours1">
                <div className="cours">
                    <div className="cours__wrapper">
                        <h1>Courses</h1>
                        <h2><Link to="/">Home >> </Link> Courses</h2>
                    </div>
                </div>
            </div>
            <br /><br /><br /><br /><br /><br /><br />
            <Subjects />
            <br />
            <Courses />
            <br />
            <Footer />
        </>
    )
}

export default Cours