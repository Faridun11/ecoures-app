import React from 'react'
import { Link } from 'react-router-dom'
import Teachers from '../Teachers/Teachers'
import Footer from '../Footer/Footer'
import './Teach.scss'

const Teach = () => {
    return (
        <>
            <div className="teach1">
                <div className="teach">
                    <div className="teach__wrapper">
                        <h1>Teachers</h1>
                        <h2><Link to="/">Home >> </Link> Teachers</h2>
                    </div>
                </div>
            </div>
            <br /><br />
            <Teachers />
            <Teachers />
            <br />
            <Footer />
        </>
    )
}

export default Teach