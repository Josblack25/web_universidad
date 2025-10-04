import React from 'react'
import {newEmail, email, phoneCall, map} from '../../assets'

export default function Contac() {
    return (
        <div className="contact">
            <div className="contact-col">

                <h3>Send us a message <img src={newEmail} alt="icon message" /></h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Sequi facere natus enim optio eius fuga molestiae doloribus
                    laborum sunt ullam doloremque voluptas ut voluptatem pariatur
                    nesciunt, in praesentium placeat veritatis.
                </p>
                <ul>
                    <li> <img src={email} alt="email icon" />Contac@DallerAdonis.deb</li>
                    <li><img src={phoneCall} alt="phone icon" />+58 135 7954</li>
                    <li><img src={map} alt="map icon" />Venezuela- Caras</li>
                </ul>
            </div>
            <div className="contact-col"></div>
        </div>
    )
}
