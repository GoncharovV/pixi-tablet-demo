import { type FC, type PropsWithChildren, useReducer } from 'react';
import { Container, Graphics, Sprite, Text } from 'pixi.js';
import { Viewport } from 'pixi-viewport';
import { Application, extend, type PixiReactElementProps, useApplication } from '@pixi/react';

import { BunnySprite } from './Bunny';
import { BunnyGroup } from './Group';
import { Table } from './Table/Table';


extend({ Viewport, Container, Sprite, Graphics, Text });

declare module '@pixi/react' {
  interface PixiElements
  {
    pixiViewport: PixiReactElementProps<typeof Viewport>;
  }
}

export const App = () => {
  return (
    <main style={{ width: '100%', height: '100vh' }}>
      <Application
        width={window.innerWidth}
        height={window.innerHeight + 100}
        eventMode="static"
      >
        <ViewportComponent>
          <pixiContainer>
            <BunnySprite />

            {Array.from({ length: 10 }).map((_, xIndex) => {
              return Array.from({ length: 100 }).map((_, yIndex) => {
                return (
                  <Table key={`${xIndex}-${yIndex}`} x={600 + xIndex * 220} y={100 + yIndex * 240} />
                );
              });
            }).flat()}
            <Table x={600} y={100} />
            <Table x={200} y={100} />
            <Table x={400} y={400} />
            <BunnyGroup />
          </pixiContainer>
        </ViewportComponent>
      </Application>
    </main>
  );
};

const ViewportComponent: FC<PropsWithChildren> = (props) => {
  const { app } = useApplication();


  return (
    <pixiViewport
      events={app.renderer.events}
      ref={(viewport) => {
        viewport?.drag().pinch().wheel().clampZoom({
          maxScale: 5, // zoom 500%
          minScale: 0.2, // zoom 20%
        });

        console.log('ref from pixiViewport');
      }}

    >
      {props.children}
    </pixiViewport>
  );
};
