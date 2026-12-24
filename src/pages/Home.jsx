import NavBar from "../components/NavBar";
import Email from "../components/Email";
import Services from "../components/Services";
import Portafolio from "../components/Portafolio";
import Marcas from "../components/Marcas";
import Proceso from "../components/Proceso";
import "../Styles/Home.css";

export default function Home({ language, setLanguage }) {
    return (
        <div>
            <NavBar
                language={language}
                setLanguage={setLanguage}
            />

 
            <Services
                language={language}
            />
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