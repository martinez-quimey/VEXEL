import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";

function App() {
    const [language, setLanguage] = useState(() => {
        return navigator.language.toLowerCase().startsWith("es")
            ? "es"
            : "en";
    });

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