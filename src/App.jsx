import './App.css'
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Contact from './components/Contact/Contact';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Education from './components/Education/Education';
import References from './components/References/References';
import SudokuDemo from './components/sudokuDemo';


function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <SudokuDemo />
      <Education />
      <References />
      <Contact />
    </>
  )
}

export default App;
