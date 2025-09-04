import React from 'react'
import "./Footer.scss"

const Footer = () => {
    return (
        <footer className='footer'>
            <div className="footer__wrapper">
                <ul className='start'>
                    <li>
                        <h1>Get In Touch</h1>
                    </li>
                    <li>
                        <p><i class="fa-solid fa-location-dot"></i>123 Street, New York, USA</p>
                    </li>
                    <li>
                        <p><i class="fa-solid fa-phone"></i>+012 345 67890</p>
                    </li>
                    <li>
                        <p><i class="fa-solid fa-envelope"></i>info@example.com</p>
                    </li>
                    <li className='flex'>
                        <p><i class="fa-brands fa-twitter"></i></p>
                        <p><i class="fa-brands fa-facebook-f"></i></p>
                        <p><i class="fa-brands fa-linkedin-in"></i></p>
                        <p><i class="fa-brands fa-instagram"></i></p>
                    </li>
                </ul>
                <ul className='center'>
                    <li>
                        <h1>Our Courses</h1>
                    </li>
                    <li>
                        <h3><i class="fa-solid fa-angle-right"></i>Web Design</h3>
                    </li>
                    <li>
                        <h3><i class="fa-solid fa-angle-right"></i>Apps Design</h3>
                    </li>
                    <li>
                        <h3><i class="fa-solid fa-angle-right"></i>Marketing</h3>
                    </li>
                    <li>
                        <h3><i class="fa-solid fa-angle-right"></i>Research</h3>
                    </li>
                    <li>
                        <h3><i class="fa-solid fa-angle-right"></i>SEO</h3>
                    </li>
                </ul>
                <ul className='end'>
                    <li>
                        <h1>Newsletter</h1>
                    </li>
                    <li>
                        <span>
                            Rebum labore lorem dolores kasd est, et ipsum amet et at kasd, ipsum sea tempor magna tempor. Accu kasd sed ea duo ipsum. Dolor duo eirmod sea justo no lorem est diam
                        </span>
                    </li>
                    <li className='inflex'>
                        <input type="text" placeholder='Your Email Address' />
                        <button>Sing Up</button>
                    </li>
                </ul>
            </div>
            <hr />
            <div className="footer__end">
                <ul>
                    <li>
                        <h2>© <span>Domain Name</span>. All Rights Reserved. Designed by <span>HTML Codex</span></h2>
                    </li>
                </ul>
                <ul>
                    <li>
                        <h2>Privacy</h2>
                    </li>
                    <li>
                        <h2>Terms</h2>
                    </li>
                    <li>
                        <h2>FAQs</h2>
                    </li>
                    <li>
                        <h2>Help</h2>
                    </li>
                </ul>
            </div>
        </footer>
    )
}

export default Footer