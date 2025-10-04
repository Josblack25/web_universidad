import { playLogo, estudiante } from "../../assets"

export default function About() {
    return (
        <section className='about'>

            <div className="about-letf">
                <img src={estudiante} alt="estudiantes" className="about-img"/>
                <img src={playLogo} alt="play icon" className="play-icon" />
            </div>

            <div className="about-right">

                <h3 className="font-black text-4xl ">SOBRE LA UNIVERSIDAD</h3>

                <h2 className="font-extralight text-2xl">Olvida el Pasado y Aprende Hoy</h2>
                <br />
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Blanditiis sit doloremque, tempore repellendus dolores accusamus
                    voluptatem molestiae vero iusto dolore quibusdam nam non! Sequi laboriosam
                    fugit at expedita placeat esse!
                </p>

                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Atque consectetur quisquam a id fuga impedit molestiae,
                    officiis at iure recusandae maxime placeat omnis consequatur,
                    asperiores quia libero voluptas obcaecati. Repellat.
                </p>

                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Et tempore provident perspiciatis voluptatibus accusamus dolorum
                    sed eaque dignissimos labore odit architecto harum, facere sint reiciendis
                    dolore expedita tenetur fugit. Laborum.
                </p>

            </div>
        </section>
    )
}
