import Dial from "./gadgets/Dial";
import Knob from "./gadgets/Knob";
import Slider from "./gadgets/Slider";
import Switch from "./gadgets/Switch";
import Page from "./Page";
import WaveControls from "./three/WaveControls";

export const Tinker = () => {
    return (
      <Page name="Tinker page">
        <div className="kat-body" />
        <div className="screen">
          <div className="inner-screen">
            <div className="text-screen">
              {/* <h3>Hello World</h3> */}
            </div>
          </div>
        </div>
        <div className="controls">
          <div className="left panel">
            <div className="control-buttons">
              <button className="control-button top"><div/></button>
              <button className="control-button top"><div/></button>
              <button className="control-button top"><div/></button>
              <button className="control-button bottom"><div/></button>
              <button className="control-button bottom"><div/></button>
              <button className="control-button bottom"><div/></button>
            </div>
            <div className="control-gear">
              <div className="gear-out">
                <Dial />
                <Switch />
              </div>
              <Slider />
            </div>
          </div>
          <div className="middle panel">
            <Knob />
          </div>
          <div className="right panel">
            <div className="control-buttons">
              <button className="control-button top"><div/></button>
              <button className="control-button top"><div/></button>
              <button className="control-button top"><div/></button>
              <button className="control-button bottom"><div/></button>
              <button className="control-button bottom"><div/></button>
              <button className="control-button bottom"><div/></button>
            </div>
            <div className="control-gear">
              <Slider />
              <div className="gear-out">
                <Dial />
                <Switch />
              </div>
            </div>
          </div>
        </div>

      </Page>
    );
  }
  
  export default Tinker;
  
  // Lincoln Logfs
