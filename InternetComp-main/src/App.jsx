
import Lenis from 'lenis';
import Homepage from './pages/Homepage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
const App = () => {

  // Initialize Lenis
  const lenis = new Lenis({
    lerp: 0.04
  });

  // Use requestAnimationFrame to continuously update the scroll
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  return (
    <>
      <Homepage />
      <Footer />

    </>
  )
}

export default App
