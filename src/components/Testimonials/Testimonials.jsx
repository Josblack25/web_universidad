import React from 'react'
import NextButton from '../Hooks/Button/NextButton'
import PrevButton from '../Hooks/Button/PrevButton'
import { useRef } from 'react'


const testimonioUser = [
    {
        name: "Daller 1",
        image: "https://avatars.githubusercontent.com/u/102626688?v=4",
        title: "Estudiante de Desarrollo Web",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum"
    },
    {
        name: "Daller 2",
        title: "Estudiante de Desarrollo Web",
        image: "https://avatars.githubusercontent.com/u/102626688?v=4",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum"
    },
    {
        name: "Daller 3",
        title: "Estudiante de Desarrollo Web",
        image: "https://avatars.githubusercontent.com/u/102626688?v=4",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum"
    },
    {
        name: "Daller 4",
        title: "Estudiante de Desarrollo Web",
        image: "https://avatars.githubusercontent.com/u/102626688?v=4",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum"
    }

]

export default function Testimonials() {

    const sliderRef = useRef(null);


    return (
        <div className='testimonials '>

            <div className="slider">
                <ul ref={sliderRef} >
                    {
                        testimonioUser.map((user, index) => (
                            <li key={index} className='testimonio-item'>
                                <div className='slide'>
                                    <div className="user-info">
                                        <img src={user.image} alt={user.name} />

                                        <div className="testimonio-text">
                                            <h3>{user.name}</h3>
                                            <span>{user.title}</span>
                                        </div>
                                    </div>
                                    <p>{user.text}</p>
                                </div>
                            </li>
                        ))
                    }
                </ul>
            </div>
            <NextButton sliderRef={sliderRef} />
            <PrevButton sliderRef={sliderRef} />
        </div>
    )
}
