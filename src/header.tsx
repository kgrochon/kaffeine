import { useEffect, useRef, useState } from "react";
import "./App.css";
import { tabs } from "./util/data";
import { HeaderProps, UnderlineType } from "./util/types";
import NavButton from "./assets/NavButton";

export const Header = ({ currentTab, setTab }: HeaderProps) => {
  // Create an array of refs (one for each tab)
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>(new Array(tabs.length).fill(null));
  const headerButton = useRef<HTMLButtonElement>(null!);
  const [underline, setUnderline] = useState<UnderlineType>({width: 0, left: 0, visible: false});

  useEffect(() => {
    if (currentTab === "Home") {
      setUnderline({
        width: headerButton.current.offsetWidth -30,
        left: headerButton.current.offsetLeft + 15,
        visible: false
      })
    } else {
      for (let i = 0; i < tabs.length; i++) {
        if (tabs[i].name === currentTab) {
            setUnderline({
              //@ts-expect-error
              width: buttonRefs.current[i]?.offsetWidth,
              //@ts-expect-error
              left: buttonRefs.current[i]?.offsetLeft,
              visible: true
            })
        }
      }
    }

  }, [currentTab])
  return (
    <header className="header">
      <div className="head-group">
        <button ref={headerButton} className="head-button" onClick={() => setTab("Home")}>
          <div className="head-tag">
            <h1>KATHERINE ROCHON</h1>
          </div>
        </button>
      </div>
      <nav className="nav">
        {tabs.map((tab, index) => (
          <NavButton
            key={tab.name}
            ref={(el) => (buttonRefs.current[index] = el)}
            name={tab.name}
            isSelected={currentTab === tab.name}
            onClick={() => setTab(tab.name)}
          />
        ))}
      </nav>
      <div 
      className="underline" 
      style={{
        width: underline.width, 
        transform: `translateX(${underline.left}px`, 
        display: underline.visible ? "block" : "none"
      }} />
    </header>
  );
};

export default Header;
