
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Play, Pause, Maximize } from "lucide-react";

const videoPlaylist = [
  { title: "Lesson A1", url: "/VEDIO/A1.mp4" },
  { title: "Lesson A2", url: "/VEDIO/A2.mp4" },
  { title: "Lesson A3", url: "/VEDIO/A3.mp4" },
  { title: "Lesson A4", url: "/VEDIO/A4.mp4" },
  { title: "Lesson A5", url: "/VEDIO/A5.mp4" },
  { title: "Lesson A6", url: "/VEDIO/A6.mp4" },
  { title: "Lesson A7", url: "/VEDIO/A7.mp4" },
];

export function VideoPlayer() {
  const [currentVideoIndex, setCurrentVideoIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(true); // Autoplay is on
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const playerContainerRef = React.useRef<HTMLDivElement>(null);
  
  const currentVideo = videoPlaylist[currentVideoIndex];

  const goToNextVideo = () => {
    setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videoPlaylist.length);
  };

  const goToPreviousVideo = () => {
    setCurrentVideoIndex((prevIndex) => (prevIndex - 1 + videoPlaylist.length) % videoPlaylist.length);
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
        if (isPlaying) {
            videoRef.current.pause();
        } else {
            videoRef.current.play();
        }
        setIsPlaying(!isPlaying);
    }
  };
  
  const toggleFullScreen = () => {
    const playerContainer = playerContainerRef.current;
    if (!playerContainer) return;

    if (!document.fullscreenElement) {
        playerContainer.requestFullscreen().catch(err => {
            console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
        });
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
  };

  React.useEffect(() => {
    if (videoRef.current) {
        videoRef.current.src = currentVideo.url;
        videoRef.current.load();
        videoRef.current.play().catch(error => {
            if (error.name !== 'AbortError') {
              console.error("Video play failed:", error);
            }
        });
        setIsPlaying(true);
    }
  }, [currentVideo.url]);

  return (
    <div className="space-y-4" ref={playerContainerRef}>
      <div className="aspect-video overflow-hidden rounded-lg border bg-muted">
        <video 
          ref={videoRef}
          className="w-full h-full object-cover" 
          playsInline
          onEnded={goToNextVideo} // Go to next video when current one ends
        >
          <source src={currentVideo.url} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{currentVideo.title}</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={goToPreviousVideo}>
            <ChevronLeft className="h-6 w-6" />
             <span className="sr-only">Previous Video</span>
          </Button>
           <Button variant="outline" size="icon" onClick={togglePlayPause}>
            {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
            <span className="sr-only">{isPlaying ? 'Pause' : 'Play'}</span>
          </Button>
          <Button variant="outline" size="icon" onClick={goToNextVideo}>
            <ChevronRight className="h-6 w-6" />
            <span className="sr-only">Next Video</span>
          </Button>
           <Button variant="outline" size="icon" onClick={toggleFullScreen}>
            <Maximize className="h-6 w-6" />
            <span className="sr-only">Fullscreen</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
