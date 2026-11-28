import { Routes as RouterRoutes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import HireManagement from "./Pages/HireManagement.jsx";
import NavBar from './Components/NavBar';




function AppRoutes() {
    return (
        <div className="Routes">

            <NavBar/>
            <RouterRoutes>
                <Route path="/" element={<Home />} />
                <Route path="/HireManagement" element={<HireManagement/>} />
            </RouterRoutes>
        </div>
    );
}

export default AppRoutes;