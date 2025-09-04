import React from 'react'
import { Link } from 'react-router-dom'
import "./Header.scss"

const Header = () => {
    return (
        <>
            <header className='header'>
                <div className="header__wrapper">
                    <div className="top">
                        <ul>
                            <li>
                                <Link to="/">E<span>COURSES</span></Link>
                            </li>
                        </ul>
                        <ul>
                            <li>
                                <i class="fa-solid fa-location-dot"></i>
                            </li>
                            <li>
                                <h6>Our Office</h6>
                                <p>123 Street, New York, USA</p>
                            </li>
                        </ul>
                        <ul>
                            <li>
                                <i class="fa-solid fa-envelope"></i>
                            </li>
                            <li>
                                <h6>Email Us</h6>
                                <p>info@example.com</p>
                            </li>
                        </ul>
                        <ul>
                            <li>
                                <i class="fa-solid fa-phone-flip"></i>
                            </li>
                            <li>
                                <h6>Call Us</h6>
                                <p>+012 345 6789</p>
                            </li>
                        </ul>
                    </div>
                    <div className="top-end">
                        <ul>
                            <li>
                                <select className='select'>
                                    <option value="Subjects" className='option'>Subjects</option>
                                    <option value="apps">Apps Design</option>
                                    <option value="marketing">Marketing</option>
                                    <option value="research">Research</option>
                                    <option value="SEO">SEO</option>
                                    <option value="html">HTML</option>
                                    <option value="css">CSS</option>
                                    <option value="JavaScript">JavaScript</option>
                                </select>
                            </li>
                        </ul>
                        <ul>
                            <li>
                                <Link to="/" className='a'>Home</Link>
                            </li>
                            <li>
                                <Link to="/about">About</Link>
                            </li>
                            <li>
                                <Link to="/courses">Courses</Link>
                            </li>
                            <li>
                                <Link to="/teachers">Teachers</Link>
                            </li>
                            <li>
                                <select className='seelect'>
                                    <option value="blog">Blog</option>
                                    <option value="Blog List">Blog List</option>
                                    <option value="Blog Detail">Blog Detail</option>
                                </select>
                            </li>
                            <li>
                                <Link to="/contact">Contact</Link>
                            </li>
                        </ul>
                        <ul>
                            <li>
                                <Link href="#" className='btn'><button>Join Now</button></Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </header>

        </>
    )
}

export default Header