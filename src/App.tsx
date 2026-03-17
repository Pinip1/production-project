import { Route, Routes } from "react-router-dom";
import { Link } from "react-router-dom";
import { MainPageLazy } from "./pages/MainPage/MainPage.lazy";
import { AboutPageLazy } from "./pages/AboutePage/AboutPage.lazy";
import { Suspense } from "react";
import { useTheme } from "./theme/useTheme";
import "./styles/index.scss";
import { ClassNames } from "./helpers/className/classNames";

const App = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className={ClassNames("app", {}, [theme])}>
            <button onClick={toggleTheme} type="button">
                Toggle
            </button>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>

            <Suspense fallback="Loading...">
                <Routes>
                    <Route path="/" element={<MainPageLazy />} />
                    <Route path="/about" element={<AboutPageLazy />} />
                </Routes>
            </Suspense>
        </div>
    )
}

export default App;