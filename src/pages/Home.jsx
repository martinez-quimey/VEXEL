import NavBar from "../components/NavBar";
import Email from "../components/Email";
import Services from "../components/Services";
import Portafolio from "../components/Portafolio";
import Marcas from "../components/Marcas";
import Proceso from "../components/Proceso";
import Introduccion from "../components/Introduccion.jsx";
import "../Styles/Home.css";

export default function Home({ language, setLanguage }) {
    return (
        <div id="inicio">
            <NavBar
                language={language}
                setLanguage={setLanguage}
            />


            <div className="home-contenido">
                <Introduccion
                    language={language}
                />
            </div>
            <div className="home-contenido">
                <Services
                    language={language}
                />
            </div>

  

            <Portafolio
                language={language}
            />

            <Marcas
                language={language}
            />

            <Proceso
                language={language}
            />

            <Email
                language={language}
            />
        </div>
    );
}