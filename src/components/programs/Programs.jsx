
import { program1, program2, program3, program3Logo, program2Logo, program1Logo } from '../../assets/index'

export default function Programs() {
    return (
        <section className=' programs '>

            <div className="program">
                <img src={program1} alt="" />

                <div className="caption">
                    <img src={program1Logo} alt="" />
                    <p>Graduado de Degree</p>
                </div>
            </div>

            <div className="program">
                <img src={program2} alt="" />

                <div className="caption">
                    <img src={program2Logo} alt="" />
                    <p>Master de Degree</p>
                </div>
            </div>

            <div className="program">
                <img src={program3} alt="" />

                <div className="caption">
                    <img src={program3Logo} alt="" />
                    <p>Post Grado</p>
                </div>
            </div>

        </section>
    )
}
