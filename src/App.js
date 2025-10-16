import logo from './logo.svg';
import './App.css';
import  NavbarPrinicipal from './components/Navbar';
import BannerPrincipal from './components/banner';
import InformacionPrincipal from './components/Informacion';
function App() {
  return (
    <div className="App">
      <NavbarPrinicipal/>
      <BannerPrincipal/>
      <br/>
      <InformacionPrincipal/>
    </div>
  );
}

export default App;
