import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, spring } from 'remotion';

export type Scene = {
  imageUrl: string;
  text: string;
};

export const VideoAd: React.FC<{ scenes: Scene[] }> = ({ scenes }) => {
  const { fps, durationInFrames } = useVideoConfig();
  
  if (!scenes || scenes.length === 0) {
    return (
      <AbsoluteFill style={{ backgroundColor: 'black', justifyContent: 'center', alignItems: 'center' }}>
        <h1 style={{ color: 'white', fontFamily: 'monospace' }}>No scenes provided</h1>
      </AbsoluteFill>
    );
  }

  const framesPerScene = Math.floor(durationInFrames / scenes.length);

  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
      {scenes.map((scene, index) => {
        return (
          <Sequence
            key={index}
            from={index * framesPerScene}
            durationInFrames={framesPerScene}
          >
            <SceneComponent scene={scene} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

const SceneComponent: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Ken Burns effect: slow scale
  const scale = 1 + (frame / fps) * 0.05;

  // Text animation: spring up
  const textY = spring({
    frame,
    fps,
    config: { damping: 12 },
    from: 50,
    to: 0,
  });

  const textOpacity = spring({
    frame,
    fps,
    config: { damping: 12 },
    from: 0,
    to: 1,
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${scale})` }}>
        <img 
          src={scene.imageUrl} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
      </AbsoluteFill>
      
      {/* Dark gradient overlay for text readability */}
      <AbsoluteFill 
        style={{ 
          background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 50%)' 
        }} 
      />

      <AbsoluteFill style={{ justifyContent: 'flex-end', padding: '10%' }}>
        <h1 
          style={{ 
            color: '#FFCC00', 
            fontFamily: 'monospace', 
            fontSize: 60, 
            fontWeight: 'bold',
            textTransform: 'uppercase',
            textShadow: '0 4px 20px rgba(0,0,0,0.8)',
            transform: `translateY(${textY}px)`,
            opacity: textOpacity,
            margin: 0
          }}
        >
          {scene.text}
        </h1>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
