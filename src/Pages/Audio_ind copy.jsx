import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import AudioPlayer from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";

const Audio_ind = () => {
  // 1) Get ?src=20 from URL
  const { search } = useLocation();               // search = "?src=20"
  const params = new URLSearchParams(search);
  const id = params.get("src");                   // 👉 "20"

  // 2) State to store audio list + selected audio
  const [tracks, setTracks] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);

  // 3) Call API when id changes
  useEffect(() => {
    if (!id) return;

    axios
      .get(`https://app.stanleyonbible.in/api/audio?id=${id}`)
      .then((res) => {
        // your API sample:
        // { "data": [ { id, AudioName, Audio_grp, file, down_file, ... } ] }
        const list = res.data.data || [];
        setTracks(list);

        // set first audio as default selected
        if (list.length > 0) {
          setCurrentTrack(list[0]);
        }
      })
      .catch((err) => console.log(err));
  }, [id]);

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

              {/* Left side: list of audio names */}
              <div className="col-md-4">
                {tracks.length === 0 && (
                  <p>No audio found for this book.</p>
                )}

                <ul className="list-group">
                  {tracks.map((track) => (
                    <li
                      key={track.id}
                      className={`list-group-item d-flex justify-content-between align-items-center ${
                        currentTrack && currentTrack.id === track.id
                          ? "active"
                          : ""
                      }`}
                      style={{ cursor: "pointer" }}
                      onClick={() => setCurrentTrack(track)}   // 👉 when Name click, set audio
                    >
                      {track.AudioName}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right side: player + download */}
              <div className="col-md-8">
                {currentTrack ? (
                  <>
                    <h5 className="mb-3">{currentTrack.AudioName}</h5>

                    {/* Simple HTML5 audio player */}
                    {/* <audio
                      src={currentTrack.file}
                      controls
                      className="w-100"
                    >
                      Your browser does not support the audio element.
                    </audio> */}
                    
<AudioPlayer
  src={currentTrack.file}
   
  controls
/>

                    <div className="mt-3">
                      <a
                        href={currentTrack.down_file}
                        className="btn btn-primary me-2"
                        download
                      >
                        Download Audio
                      </a>
                    </div>
                  </>
                ) : (
                  <p>Select an audio from the list.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Audio_ind;
