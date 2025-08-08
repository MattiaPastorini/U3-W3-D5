import './App.css';
import Topbar from './assets/Components/Topbar';
import Sidebar from './assets/Components/Sidebar';
import Home from './assets/Pages/Home';
import Footer from './assets/Components/Footer';
import Navbar from './assets/Components/Navbar';

function App() {
  return (
    <div className="app-container">
      
      <Topbar />
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Navbar/>
        <Home />
        <Footer />
      </div>
    </div>
  );
}

export default App;
