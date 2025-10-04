
import { useEffect, useState } from 'react';
import { logo } from '../../assets';

export default function Navbar() {

  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    window.addEventListener('scroll', () => {
      window.scrollY > 50 ? setSticky(true) : setSticky(false)

    })
  }, [])

  return (

    <nav className={`navbar ${sticky ? 'dark-navar' : '' } flex flex-row justify-between items-center `}>

      <div className='logo-nav flex flex-row items-center gap-3'>
        <img src={logo} alt="" />

        <h1>Campus Virtual</h1>
      </div>

      <div className='flex items-center  nav-containers mr-5'>

        <ul className=' flex justify-between  gap-3.5 '>
          <li>Home</li>
          <li>Program</li>
          <li>About</li>
          <li>Campus</li>
          <li><button className="btn">Contacto</button></li>
        </ul>
      </div>



    </nav>
  )
};
