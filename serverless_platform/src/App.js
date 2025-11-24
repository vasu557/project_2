import React, { useEffect, useRef } from "react";
import videojs from "video.js";
import "video.js/dist/video-js.css";
import "./App.css"; // Import the custom styles

function App() {
  const videoRef = useRef(null);
  const playerRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (videoRef.current && !playerRef.current) {
        playerRef.current = videojs(videoRef.current, {
          autoplay: true,
          controls: true,
          responsive: true,
          fluid: true,
          sources: [
            {
              src: "https://b3dc29f33ed3.us-east-1.playback.live-video.net/api/video/v1/us-east-1.654654219466.channel.akzLAdDNSrkj.m3u8", // Your IVS .m3u8 link
              type: "application/x-mpegURL",
            },
          ],
        });
      }
    }, 0);

    return () => {
      clearTimeout(timer);
      if (playerRef.current) {
        playerRef.current.dispose();
        playerRef.current = null;
      }
    };
  }, []);

  return (
    <div className="app">
      <h1 className="title">📺 Project Space Live Stream</h1>
      <div data-vjs-player className="video-container">
        <video
          ref={videoRef}
          className="video-js vjs-default-skin vjs-fill"
          playsInline
          crossOrigin="anonymous"
        />
      </div>
    </div>
  );
}

export default App;
