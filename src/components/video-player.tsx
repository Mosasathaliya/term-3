
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const videoPlaylist = [
  {
    title: "Lesson A1",
    url: "/VEDIO/A1.mp4",
  },
  {
    title: "Lesson A2",
    url: "/VEDIO/A2.mp4",
  },
  {
    title: "Instructional Video 1",
    url: "/VEDIO/WhatsApp Video 2025-08-03 at 02.17.36_7853a6ea.mp4",
  },
  {
    title: "Instructional Video 2",
    url: "/VEDIO/WhatsApp Video 2025-08-03 at 02.17.35_e4749628.mp4",
  },
  {
    title: "Instructional Video 3",
    url: "/VEDIO/WhatsApp Video 2025-08-03 at 02.17.38_9c2178cc.mp4",
  },
  {
    title: "Instructional Video 4",
    url: "/VEDIO/WhatsApp Video 2025-08-03 at 02.17.38_8548cc74.mp4",
  },
  {
    title: "Instructional Video 5",
    url: "/VEDIO/WhatsApp Video 2025-08-03 at 02.17.38_44227bbd.mp4",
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
    videoRef.current?.play().catch(error => {
        console.error("Video autoplay was prevented:", error);
        // Autoplay was prevented, which is common. User will have to click play.
    });
  }, [currentVideoIndex]);

  const currentVideo = videoPlaylist[currentVideoIndex];

  return (
    <div className="space-y-4">
      <div className="aspect-video overflow-hidden rounded-lg border bg-muted">
        <video ref={videoRef} controls className="w-full h-full object-cover" key={currentVideo.url} playsInline>
          <source src={encodeURI(currentVideo.url)} type="video/mp4" />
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
