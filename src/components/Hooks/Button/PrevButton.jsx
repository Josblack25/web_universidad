import { prev } from "../../../assets"

export default function PrevButton({ sliderRef }) {

    const  moveBackward = () => {
        const slider = sliderRef.current;
        if (!slider || slider.lasElementsChild)
            return;
        slider.insertBefore(slider.lastElementChild, slider.firstElementChild);
    }

    return (
        <button className='container-prev-button' onClick={moveBackward} >
            <img src={prev} alt="prev-button" className='prev-button' />
        </button>
    )
}
