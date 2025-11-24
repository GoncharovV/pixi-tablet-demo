import { useEffect, useRef, useState } from 'react';
import { Assets, Container, Sprite, Texture } from 'pixi.js';
import { Viewport } from 'pixi-viewport';
import { Application, extend } from '@pixi/react';

import { BunnySprite } from './Bunny';
import { BunnyGroup } from './Group';


extend({ Viewport, Container, Sprite });

export const App = () => {
  return (
    <main style={{ width: '100%', height: '100vh' }}>
      <Application
        width={window.innerWidth}
        height={window.innerHeight}
        eventMode="static"
      >
        {/* <pixiViewport> */}
        <pixiContainer>
          <BunnySprite />

          <BunnyGroup />
        </pixiContainer>
        {/* </pixiViewport> */}
      </Application>
    </main>
  );
};
