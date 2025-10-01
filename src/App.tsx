import './App.css';
import './components/three/three.css';
import './components/gadgets/gadgets.css';
import About from './components/About';
import Boundary from './components/Boundary';
import Home from './components/Home';
import Radio from './components/Radio';
import Tinker from './components/Tinker';
import Header from './header';
import { useEffect, useState } from 'react';
import ThreeCanvas from './components/three/ThreeCanvas';
import WaveControls from './components/three/WaveControls';
import Frogger from './components/frogger/Frogger';
import { Kat } from './components/Kat';

export const App = () => {
  const [tab, setTab] = useState("Home");
  const [docWidth, setDocWidth] = useState(window.innerWidth);
  const [mainOffset, setMainOffset] = useState<number | undefined>(undefined);

  useEffect(() => {
    const handleResize = () => {
      setDocWidth(window.innerWidth);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const skillsDiv = document.getElementById("skills");

    if (skillsDiv) {
      const offsetLeft = skillsDiv.getBoundingClientRect().left + window.scrollX;
      console.log(`Skills div absolute offsetLeft: ${offsetLeft}px`);
      setMainOffset(offsetLeft-125)
    } else {
      setMainOffset(undefined)
    }
  }, [docWidth]); 

  return (
    <div className="App">
      <Header setTab={setTab} currentTab={tab} />
      <>
      <Home />
      <Boundary /> 
      <Tinker />
      <Radio />
      {/* <ThreeCanvas mode={2} /> */}
      {/* <Frogger /> */}
      </>
      <Kat docWidth={docWidth} left={mainOffset}/>
    </div>
  );
}

export default App;
