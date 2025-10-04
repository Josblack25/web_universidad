import Button from '../Hooks/Button/Button.jsx'

export default function Hero() {
    return (
        <section className='hero containers flex items-center justify-center '>

            <div className="hero-text  items-center text-center max-w-[800px] ">
                <h1 className=' text-[60px] font-semibold '>
                    La mejor educacion para los Mejores Estudiantes
                </h1>
                <br />
                <p className=' max-w[700px]  ' >
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Eaque rem explicabo nulla iure dolores architecto soluta.
                    Earum atque error consequuntur rem autem exercitationem ut
                    unde repellendus voluptas eveniet, quas a!
                </p>
                <br />

                <Button
                    label="Quieres saber más"
                    variant="outline"
                    size="lg"
                />

            </div>


        </section>
    )
}
