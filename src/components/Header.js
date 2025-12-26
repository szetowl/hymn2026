import React, { useContext } from "react";
import "./Header.css";
import { GlobalContext } from "../context/GlobalState";
import QueueMusicIcon from "@mui/icons-material/QueueMusic";

// src/components/Header.js
function Header() {
  const { homePage, toggleHomePage, playing, togglePlaying } =
    useContext(GlobalContext);

  const backHome = () => {
    if (!homePage) {
      toggleHomePage();
    }
    if (playing) {
      togglePlaying();
    }
  };
  return (
    <div className="header">
      <h2 className="headerText">詩 歌 樂</h2>

      {
        //homePage=false ,display back home icon
        !homePage && (
          <button className="list-button" onClick={backHome}>
            <QueueMusicIcon className="icon-style" />
          </button>
        )
      }
    </div>
  );
}

export default Header;
