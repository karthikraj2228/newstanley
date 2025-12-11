import React, { useEffect, useState ,useRef } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import AudioPlayer from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";

const Audio_ind = () => {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const id = params.get("src");

  const audioRef = useRef(null);


  const [tracks, setTracks] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false); // ✅ bottom modal open/close

  useEffect(() => {
    if (!id) return;

    axios
      .get(`https://app.stanleyonbible.in/api/audio?id=${id}`)
      .then((res) => {
        const list = res.data.data || [];
        setTracks(list);
      })
      .catch((err) => console.log(err));
  }, [id]);

  const handleTrackClick = (track) => {
    setCurrentTrack(track);     // set selected audio
    setIsPlayerOpen(true);      // open bottom sheet
  };
const handleClose = () => {
  // stop audio
  if (audioRef.current) {
    audioRef.current.audio.current.pause();
    audioRef.current.audio.current.currentTime = 0; // reset to beginning
  }

  setIsPlayerOpen(false);
};

  return (
    <div className="container py-4">
        <section className="breadcrumb section-bg-two mb-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="text-center">
                <h1 className="mb-0 splitTextStyleOne text-capitalize">Audio Viewer
</h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-bg-two mt-4">
        <div className="container">
          <div className="tw-py-9 tw-px-8">
            <div className="row gy-4">
              <div className="col-12">
                <h3 className="mb-3">Audio Viewer</h3>
              </div>

              {/* List of audio items */}
              <div className="col-12">
                {tracks.length === 0 && <p>No audio found.</p>}

                <ul className="list-group">
                  {tracks.map((track) => (
                    <li
                      key={track.id}
                      className="list-group-item d-flex justify-content-between align-items-center"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleTrackClick(track)}  // 👈 open bottom modal
                    >
                      {track.AudioName}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🔽 Bottom Sheet Player */}
      {currentTrack && (
        <div
          className={`audio-bottom-sheet ${
            isPlayerOpen ? "audio-bottom-sheet--open" : ""
          }`}
        >
          <div className="audio-bottom-sheet-inner">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <strong>{currentTrack.AudioName}</strong>

               
              <button
  type="button"
  className="btn btn-sm btn-outline-light"
  onClick={handleClose}
>
  ✕
</button>

            </div>

            <AudioPlayer
  ref={audioRef}
  src={currentTrack.file}
  autoPlay
  controls
  style={{ width: "100%" }}
/>


            <div className="mt-2 text-end">
              <a
                href={currentTrack.down_file}
                className="btn btn-sm btn-primary"
                download
              >
                Download
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Audio_ind;
