import React from 'react';
import {Composition} from 'remotion';
import {Memories} from './Memories';
export const Root: React.FC = () => (
  <Composition id="Memories" component={Memories} durationInFrames={450} fps={30} width={1080} height={1350} />
);
