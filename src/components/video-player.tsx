
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
  const videoRef = React.useRef<HTMLVideoElement>(null);
  
  const currentVideo = videoPlaylist[currentVideoIndex];

  const goToNextVideo = () => {
    setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videoPlaylist.length);
  };

  const goToPreviousVideo = () => {
    setCurrentVideoIndex((prevIndex) => (prevIndex - 1 + videoPlaylist.length) % videoPlaylist.length);
  };
  
  React.useEffect(() => {
    if (videoRef.current) {
        videoRef.current.load();
        videoRef.current.play().catch(error => {
            // This error can happen if the user navigates away quickly.
            // It's safe to ignore in most cases.
            if (error.name !== 'AbortError') {
              console.error("Video play failed:", error);
            }
        });
    }
  }, [currentVideo.url]);


  return (
    <div className="space-y-4">
      <div className="aspect-video overflow-hidden rounded-lg border bg-muted">
        <video 
          ref={videoRef}
          controls 
          autoPlay
          className="w-full h-full object-cover" 
          playsInline
          key={currentVideo.url} // Use key to force re-render on src change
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
          <Button variant="outline" size="icon" onClick={goToNextVideo}>
            <ChevronRight className="h-6 w-6" />
            <span className="sr-only">Next Video</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
