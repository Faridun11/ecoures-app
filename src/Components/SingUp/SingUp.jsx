import React from 'react'
import "./SingUp.scss"

const SingUp = () => {
    return (
        <div className="singup">
            <div className="singupp">
                <div className="singup__wrapper">
                    <div className="text">
                        <h2>Need Any Courses</h2>
                        <h1>30% Off For New Students</h1>
                        <p>Invidunt lorem justo sanctus clita. Erat lorem labore ea, justo dolor lorem ipsum ut sed eos, ipsum et dolor kasd sit ea justo. Erat justo sed sed diam. Ea et erat ut sed diam sea ipsum est dolor</p>
                        <h4><i class="fa-solid fa-check"></i>Labore eos amet dolor amet diam</h4>
                        <h4><i class="fa-solid fa-check"></i>Etsea et sit dolor amet ipsum</h4>
                        <h4><i class="fa-solid fa-check"></i>Diam dolor diam elitripsum vero.</h4>
                    </div>
                    <div className="from">
                        <div className="sing">
                            <h1>Sign Up Now</h1>
                        </div>
                        <div className="input">
                            <input type="text" placeholder='Your name' />
                            <input type="text" placeholder='Your email' />
                            <select>
                                <option value="select">Select a course</option>
                                <option value="select1">Course 1</option>
                                <option value="select2">Course 2</option>
                                <option value="select3">Course 3</option>
                            </select>
                            <button>Sing Up Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SingUp