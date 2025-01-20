import React, { useState, useEffect, useRef } from "react";
import { CodeSkills, ToolSkills, TopicSkills } from "../util/data";
import Page from "./Page";
import Kat from "./images/kat.svg";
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
          I’m a software engineer based in Metro Detroit. I love experimenting
          with the web, drawing on paper and pixels, and picking apart
          architecture in software and suburban homes.
        </p>
        <br />
        <p>
          I work at Alchemie Solutions, an ed-tech startup, based in Troy, MI.
          We create intuitive learning tools with a focus on user interaction
          and emphasis on accessibility.
        </p>
        <br />
        <p>I’m keen on learning.</p>
      </div>
      <div className="skills-content">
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
        <div className="kat">
          <img className="head" src={Kat} alt="Kat Body" />
          <div className="body"> </div>
          <div className="right-arm">
            <svg xmlns="http://www.w3.org/2000/svg" width="87" height="147" viewBox="0 0 87 147" fill="none">
              <path d="M84.5 2.5L3 84L84.5 144.5" stroke="#E34944" strokeWidth="6" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="left-arm">
            <svg xmlns="http://www.w3.org/2000/svg" width="110" height="109" viewBox="0 0 110 109" fill="none">
              <path d="M3 106L91 103L106.037 21V3.5" stroke="#E34944" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
      
      </Page>
  );
};

export default Home;
