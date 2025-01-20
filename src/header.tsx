import './App.css';
import { tabs } from './util/data';
import { HeaderProps } from './util/types';

export const Header = ({
  currentTab,
  setTab
} : HeaderProps) => {
  return (
      <header className="header">
        <div className="head-group">
          <button 
          className="head-tag" 
          onClick={() => setTab("Home")}>
            <h1>KATHERINE ROCHON</h1>
          </button>
        </div>
        <nav className="nav">
        {tabs.map((t) => {
                return (
                    <button 
                    key={t.name}
                    className={`nav-button ${currentTab === t.name ? "button-selected" : ""}`}
                    onClick={() => {setTab(t.name)}}>
                        {t.name}
                    </button>
                )
            })}
        </nav>
      </header>
  );
}

export default Header;
