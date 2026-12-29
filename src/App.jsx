import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { About } from "./component/section/About";
import { Contact } from "./component/section/Contact";
import { Home } from "./component/section/Home";
import { Navbar } from "./component/section/Navbar";
import { Project } from "./component/section/Project";
import { Skills } from "./component/section/Skills";

const PortfolioPage = () => (
  <>
    <Home />
    <About />
    <Skills />
    <Project />
    <Contact />
  </>
);

function App() {
  return (
    <div className="min-h-screen bg-[#07111c] text-slate-100">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<PortfolioPage />} />
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="/projects" element={<Navigate to="/#projects" replace />} />
          <Route path="/skills" element={<Navigate to="/#skills" replace />} />
          <Route path="/contact" element={<Navigate to="/#contact" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
