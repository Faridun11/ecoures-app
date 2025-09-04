import React from 'react'
import "./Subjects.scss"

const Subjects = () => {
    return (
        <div className="subjects">
            <div className="subjects__wrapper">
                <h4>Subjects</h4>
                <h1>Explore Top Subjects</h1>

                <div className="sub-card">

                    <div className="web">
                        <div className="text">
                            <h3>Web Design</h3>
                            <h5>100 Courses</h5>
                        </div>
                    </div>

                    <div className="dev">
                        <div className="text">
                            <h3>Development</h3>
                            <h5>100 CoursesF</h5>
                        </div>
                    </div>

                    <div className="game">
                        <div className="text">
                            <h3>Game Design</h3>
                            <h5>100 Courses</h5>
                        </div>
                    </div>

                    <div className="apps">
                        <div className="text">
                            <h3>Apps Design</h3>
                            <h5>100 Courses</h5>
                        </div>
                    </div>
                    <div className="marketing">
                        <div className="text">
                            <h3>Marketing</h3>
                            <h5>100 Courses</h5>
                        </div>
                    </div>
                    <div className="research">
                        <div className="text">
                            <h3>Research</h3>
                            <h5>100 Courses</h5>
                        </div>
                    </div>
                    <div className="content">
                        <div className="text">
                            <h3>Content Writing</h3>
                            <h5>100 Courses</h5>
                        </div>
                    </div>
                    <div className="seo">
                        <div className="text">
                            <h3>SEO</h3>
                            <h5>100 Courses</h5>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Subjects