import { useEffect, useState } from "react";
import Header from "./components/Header/Header";
import Inicio from "./pages/Home/Home";
import Diferenciais from "./pages/Differentials/Differentials";
import QuemSomos from "./pages/About/About";
import Servicos from "./pages/Services/Services";
import Depoimentos from "./pages/Testimonials/Testimonials";
import Contato from "./pages/Contact/Contact";
import "./App.css";

const sections = [
  { id: "home", label: "Início" },
  { id: "about", label: "Quem Somos" },
  { id: "differentials", label: "Diferenciais" },
  { id: "services", label: "Serviços" },
  { id: "testimonials", label: "Depoimentos" },
  { id: "contact", label: "Contato" },
];

function App() {
  const [activeSection, setActiveSection] = useState("inicio");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`app ${theme}`}>
      <Header
        sections={sections}
        activeSection={activeSection}
        theme={theme}
        setTheme={setTheme}
      />

      <main>
        <Inicio />
        <QuemSomos />
        <Diferenciais />
        <Servicos />
        <Depoimentos />
        <Contato />
      </main>
    </div>
  );
}

export default App;
