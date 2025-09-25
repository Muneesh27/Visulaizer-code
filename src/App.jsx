import Sidebar from './components/sidebar';
import Visualizer from './components/Visualizer';
import './index.css';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {

  return (
    <>
      <div className="min-h-screen bg-gray-100">
      <Header/>
      <Visualizer />
      <Footer/>
      </div>
    </>
  )
}

export default App
