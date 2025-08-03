
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const videoPlaylist = [
  {
    title: "Introduction to Advanced Grammar",
    url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  },
  {
    title: "Mastering Complex Syntax",
    url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  },
  {
    title: "The Nuances of Narrative Tenses",
    url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  },
];

export function VideoPlayer() {
  const [currentVideoIndex, setCurrentVideoIndex] = React.useState(0);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  const goToNextVideo = () => {
    setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videoPlaylist.length);
  };

  const goToPreviousVideo = () => {
    setCurrentVideoIndex((prevIndex) => (prevIndex - 1 + videoPlaylist.length) % videoPlaylist.length);
  };
  
  React.useEffect(() => {
    videoRef.current?.load();
  }, [currentVideoIndex]);

  const currentVideo = videoPlaylist[currentVideoIndex];

  return (
    <div className="space-y-4">
      <div className="aspect-video overflow-hidden rounded-lg border bg-muted">
        <video ref={videoRef} controls className="w-full h-full object-cover" key={currentVideo.url}>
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
