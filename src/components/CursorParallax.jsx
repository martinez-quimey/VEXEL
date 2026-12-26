
import { useEffect } from "react";

export default function CursorParallax() {
    useEffect(() => {
        // Solo activar el efecto en dispositivos con mouse
        const tieneMouse = window.matchMedia("(pointer: fine)").matches;

        if (!tieneMouse) return;

        function moverIlustraciones(event) {
            // Posición del cursor respecto al centro de la pantalla
            const x = (event.clientX / window.innerWidth - 0.5) * 2;
            const y = (event.clientY / window.innerHeight - 0.5) * 2;

            // Desplazamiento máximo en píxeles
            const movimientoX = x * 18;
            const movimientoY = y * 18;

            document.documentElement.style.setProperty(
                "--parallax-x",
                `${movimientoX}px`
            );

            document.documentElement.style.setProperty(
                "--parallax-y",
                `${movimientoY}px`
            );
        }

        window.addEventListener("mousemove", moverIlustraciones);

        return () => {
            window.removeEventListener("mousemove", moverIlustraciones);
        };
    }, []);

    return null;
}
