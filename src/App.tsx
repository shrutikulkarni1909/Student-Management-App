import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Students from "./pages/Student";

function App() {
    return (
        <div>
            <h1>Student Management System</h1>

            <nav>
                <Link to="/">Home</Link>
                {" | "}
                <Link to="/students">Students</Link>
            </nav>

            <hr />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/students" element={<Students />} />
            </Routes>
        </div>
    );
}

export default App;