
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";

function App() {
    const [language, setLanguage] = useState(() => {
        return navigator.language.toLowerCase().startsWith("es")
            ? "es"
            : "en";
    });

    useEffect(() => {
        // Detectar si el dispositivo tiene mouse
        const tieneMouse = window.matchMedia("(pointer: fine)").matches;

        if (!tieneMouse) return;

        function moverIlustraciones(event) {
            // Calcular la posición del cursor entre -1 y 1
            const x = (event.clientX / window.innerWidth - 0.5) * 2;
            const y = (event.clientY / window.innerHeight - 0.5) * 2;

            // Desplazamiento máximo de las ilustraciones
            const movimientoX = x * 18;
            const movimientoY = y * 18;

            // Actualizar variables CSS
            document.documentElement.style.setProperty(
                "--parallax-x",
                `${movimientoX}px`
            );

            document.documentElement.style.setProperty(
                "--parallax-y",
                `${movimientoY}px`
            );
        }

        function restaurarPosicion() {
            document.documentElement.style.setProperty("--parallax-x", "0px");
            document.documentElement.style.setProperty("--parallax-y", "0px");
        }

        window.addEventListener("mousemove", moverIlustraciones);
        window.addEventListener("mouseout", (event) => {
            if (!event.relatedTarget) {
                restaurarPosicion();
            }
        });

        return () => {
            window.removeEventListener("mousemove", moverIlustraciones);
        };
    }, []);

    return (
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Routes>
                <Route
                    path="/"
                    element={
                        <Home
                            language={language}
                            setLanguage={setLanguage}
                        />
                    }
                />

                <Route
                    path="*"
                    element={
                        <Home
                            language={language}
                            setLanguage={setLanguage}
                        />
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
