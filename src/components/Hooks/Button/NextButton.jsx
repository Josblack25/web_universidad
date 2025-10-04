import { next } from "../../../assets"


export default function NextButton({ sliderRef }) {

  const moveForward = () => {
      const slider = sliderRef.current;
      if (!slider || !slider.firstElementChild)
          return;
      slider.appendChild(slider.firstElementChild);
  }

  return (
    <button className='container-next-button' onClick={moveForward} >
        <img src={next} alt="next-button" className="next-button"/>
    </button>
  )
}
 