import AdminSection from "./components/AdminSection.jsx";
import BentoFeatures from "./components/BentoFeatures.jsx";
import Closing from "./components/Closing.jsx";
import Faq from "./components/Faq.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Impact from "./components/Impact.jsx";
import Navbar from "./components/Navbar.jsx";
import ProblemSolution from "./components/ProblemSolution.jsx";
import Steps from "./components/Steps.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <Steps />
        <BentoFeatures />
        <Impact />
        <AdminSection />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
