import React, { useState } from "react";
import { StyleSheet } from "react-native";
import { Video, ResizeMode } from "expo-av";
import { CustomLoader } from "../custom-laoder/CustomLoader";

interface VideoPlayerProps {
  source: number; // example: require('../../assets/video.mp4')
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ source }) => {
  const [loading, setLoading] = useState(true);
  return (
    <>
      <Video
        source={source}
        style={StyleSheet.absoluteFill}
        isLooping
        shouldPlay
        isMuted
        resizeMode={ResizeMode.COVER}
        rate={0.8}
        onLoadStart={() => setLoading(true)}
        onLoad={() => setLoading(false)}
        onError={() => setLoading(false)}
      />
      {loading && <CustomLoader fullScreen size="large" />}
    </>
  );
};

export default VideoPlayer;
