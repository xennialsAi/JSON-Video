import React from 'react';
// @ts-ignore
import { Composition } from 'remotion';
import { MyComposition } from './Composition';
import { VideoAd } from './VideoAd';

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="ImageVideo"
        component={MyComposition as any}
        durationInFrames={150}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{
          imageUrl: 'https://picsum.photos/seed/remix/1280/720'
        }}
      />
      <Composition
        id="VideoAd"
        component={VideoAd as any}
        durationInFrames={300}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{
          scenes: [
            { imageUrl: 'https://picsum.photos/seed/1/1280/720', text: 'Scene 1' },
            { imageUrl: 'https://picsum.photos/seed/2/1280/720', text: 'Scene 2' }
          ]
        }}
      />
    </>
  );
};
