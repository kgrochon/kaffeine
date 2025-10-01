import { useState, useEffect, useRef } from "react";
import { CodeSkills, ToolSkills, TopicSkills } from "../util/data";
import Page from "./Page";
const nickNames = ["Katherine.", "Kat.", "Kafrin.", "Rat."];

export const Home = () => {
  const [currentNickName, setCurrentNickName] = useState(nickNames[0]);
  const [cursor, setCursor] = useState(true);
  const [nickNameIndex, setNickNameIndex] = useState(0);
  const [timeIndex, setTimeIndex] = useState(0);
  const [isTransition, setTransition] = useState(false);
  const isAddingTextRef = useRef(false);

  useEffect(() => {
    const intervalTwo = setInterval(() => {
      setTimeIndex((prevIndex) => 1+prevIndex)
    }, 250);

    const intervalCursor = setInterval(() => {
      if (!isTransition)              // dont update cursor when transitioning nicknames
        setCursor((prevCursor) => !prevCursor)
    }, 500);

    return () => {
      clearInterval(intervalCursor); // Cleanup interval on component unmount
      clearInterval(intervalTwo); // Cleanup interval on component unmount
    }
  }, []);

  useEffect(() => {
    if (timeIndex === 10) {
      setTransition(true);
    }
    if (isTransition) {
      if (timeIndex % 5 !== 0) {
        if (currentNickName.length === 0) {
          const newIndex = (nickNameIndex + 1) % nickNames.length;
          setCurrentNickName(nickNames[newIndex][0])
          setNickNameIndex(newIndex);
          isAddingTextRef.current = true;
          return;
        }
        let newNickName = "";
        // Add to string or remove from it
        if (isAddingTextRef.current) {
          newNickName = nickNames[nickNameIndex].slice(0, currentNickName.length+1)
        } else {
          newNickName = currentNickName.slice(0, -1);
        }    
        setCurrentNickName(newNickName);
        if (newNickName === nickNames[nickNameIndex]) {
          isAddingTextRef.current = false;
          setTransition(false);
          setTimeIndex(0);
        }
      }
    }
  }, [timeIndex])


  return (
    <Page name="Home page">
      <div className="home-heading">
        <h2>Hi, I'm Katherine.</h2>
            <p>Friends call me <span>{currentNickName}</span>
            <span>{cursor || isTransition ? "|" : " "}</span></p>

      </div>
      <div className="bio-content">
        <p>
          I’m a software engineer based in metro Detroit. I love categorization, architecture, and scaling. 
        </p>
        <br />
        <p>
          I work at Alchemie Solutions, an ed-tech startup, based in Troy, MI. 
          We create intuitive learning tools with a focus on user interaction and emphasis on accessibility.
        </p>
        <svg role="img"><title>Hello</title></svg>
        <br />
        <p>I’m keen on learning.</p>
      </div>
      <div id="skills" className="skills-content">
        <h3>REPERTOIRE</h3>
        <div className="skill-lists">
          <ul className="skill-list">
            {CodeSkills.map((s, index) => (
              <li key={index}>{s}</li>
            ))}
          </ul>
          <ul className="skill-list">
            {ToolSkills.map((s, index) => (
              <li key={index}>{s}</li>
            ))}
          </ul>
          <ul className="skill-list">
            {TopicSkills.map((s, index) => (
              <li key={index}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
      
      </Page>
  );
};

export default Home;
