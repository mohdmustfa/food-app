import {Routes, Route} from "react-router-dom";
import About from "../pages/About";
import MainPage from "../components/MainPage";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";
function AppRoutes() {
    return(
        <>
        <Routes>
            <Route path="/" element={<MainPage />}/>
            <Route path="/about" element={<About />}/>
            <Route path="/contact" element={<Contact />}/>
            <Route path="*" element={<NotFound />}/>
        </Routes>
        </>
    )
}
export default AppRoutes