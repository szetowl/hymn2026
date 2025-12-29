import React, { useState, useEffect, useContext } from "react";
import { songsDB, storage } from "../firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { ref, getDownloadURL } from "firebase/storage";

import Video from "./Video";

import { GlobalContext } from "../context/GlobalState";

import "./Main.css";

function Main() {
  const { homePage, toggleHomePage } = useContext(GlobalContext);

  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSongName, setCurrentSongName] = useState();
  const [currentSongVerse, setCurrentSongVerse] = useState();
  const [currentSongURL, setCurrentSongURL] = useState();

  const lengthArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const wordArray = [
    "一字",
    "二字",
    "三字",
    "四字",
    "五字",
    "六字",
    "七字",
    "八字",
    "九字",
    "十字",
    "十一字",
    "十二字",
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        // fetch the song data from firestore
        const querySnapshot = await getDocs(
          query(collection(songsDB, "songs"), orderBy("no"))
        );
        const songsArray = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        // Songs push in pages array 'songs' with length of song's name
        const pages = [];
        for (let i = 1; i < 12; i++) {
          const page = songsArray.filter((song) => song.name.length === i);
          pages.push(page);
        }

        setSongs(pages);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }; //end of fetchData

    fetchData();
  }, []); //end of Effect

  if (loading) return <div>Loading...</div>;

  const SearchButton = ({ i }) => {
    let cn = "";
    i % 2 === 0 ? (cn = "button-link-even") : (cn = "button-link-odd");

    return (
      <a className={cn} href={"#section" + i}>
        {i}
      </a>
    );
  };

  const getSongRef = async (songPath) => {
    try {
      //get the song's URL in the storage
      const songRef = ref(storage, songPath);
      const url = await getDownloadURL(songRef);
      setCurrentSongURL(url);
    } catch (error) {
      console.error("Error downloading file URL:", error);
    }
  };

  return (
    <div>
      {homePage && (
        // Home Page of the songs list
        <div className="main-container">
          <div className="length-search-container">
            {lengthArray.map((i, index) => {
              return (
                <span className="length-block" key={index}>
                  <SearchButton i={i} />
                </span>
              );
            })}
          </div>

          {lengthArray.map((length, index) => (
            <div>
              <h2 className="length-number" key={index} id={"section" + length}>
                {wordArray[length - 1]}
              </h2>
              <ul className="ul-list">
                {songs[length - 1].map((song, index) => (
                  <div>
                    <li
                      className="list-item"
                      onClick={() => {
                        setCurrentSongVerse(song.verse);
                        setCurrentSongName(song.name);
                        getSongRef(song.src);
                        toggleHomePage();
                      }}
                      key={index}
                    >
                      {song.no} {song.name}
                    </li>
                  </div>
                ))}
              </ul>
            </div>
          ))}

          <h2 className="length-number">THE END</h2>
        </div>
      )}
      {
        // Page to play the song video
        !homePage && <Video Name={currentSongName} Verse={currentSongVerse} URL={currentSongURL} />
      }
    </div>
  );
}

export default Main;
