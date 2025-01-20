import './App.css';
import './components/three/three.css';
import './components/gadgets/gadgets.css';
import About from './components/About';
import Boundary from './components/Boundary';
import Home from './components/Home';
import Radio from './components/Radio';
import Tinker from './components/Tinker';
import Header from './header';
import { useState } from 'react';
import ThreeCanvas from './components/three/ThreeCanvas';
import WaveControls from './components/three/WaveControls';

export const App = () => {
  const [tab, setTab] = useState("Home");
  return (
    <div className="App">
      <Header setTab={setTab} currentTab={tab} />
      <>
      <Home />
      <Boundary />
      <Tinker />
      <Radio />
      <ThreeCanvas />
      </>
    </div>
  );
}

export default App;
