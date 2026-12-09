import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About me/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Header />
      <main className="mainContainer">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Footer />
      </main>
    </>
  );
}

export default App;