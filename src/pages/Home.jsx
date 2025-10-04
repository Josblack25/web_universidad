
import About from "../components/About/About"
import Campus from "../components/Campus/Campus"
import Hero from "../components/Hero/Hero"
import Programs from "../components/programs/Programs"
import Title from "../components/Hooks/Title/Title"
import Testimonials from "../components/Testimonials/Testimonials"
import Contac from "../components/Contact/Contac"


export default function Home() {
  return (
    <div>

      <Hero />
      <Title subTitle='Nuestro Programa' title='LO QUE OFRECEMOS' />
      
      <Programs />
      
      <About />
      
      <Title subTitle='Galeria' title='Fotos del Campus' />
      <Campus/>
      
      <Title subTitle='Testimonio' title='Que dicen Nuestros Estudiantes' />
      <Testimonials/>

      <Title subTitle={'Contac Us'} title={'Get in Touch'} />
      <Contac/>


    </div>
  )
}