

import { patioCampus, estudiante, recreativo, campus, estudiantes1, estudiantes2 } from "../../assets"
import Button from '../Hooks/Button/Button.jsx';

const imgContainer = [
    { img: patioCampus, titulo: "Patio del Campus" },
    { img: estudiante, titulo: "estudiantes" },
    { img: estudiantes1, titulo: "estudiantes 1" },
    { img: estudiantes2, titulo: "estudiantes 2" },
    { img: recreativo, titulo: "Recreativo" },
    { img: campus, titulo: "Campus" }
];

export default function Campus() {
    return (
        <section className="campus">
            {imgContainer.map(({ img, titulo }, index) => (
                <div className="gallery"
                    key={index}
                >
                    <img src={img} alt={titulo} />
                </div>
            ))}



            <Button
                label="Quieres saber más"
                variant="primary"
                size="lg"
            />

        </section>
    )
}
