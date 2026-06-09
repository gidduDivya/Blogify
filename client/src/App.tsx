import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BlogsList from "./components/blogspage/BlogsList";

import "./App.css";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="w-full h-full">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<BlogsList />} />
          <Route path="/admin" element={<>admin page</>} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
