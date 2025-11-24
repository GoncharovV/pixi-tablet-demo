
import { useCallback, useEffect, useRef, useState } from 'react';
import { Assets, Container, FederatedPointerEvent, Sprite, Texture } from 'pixi.js';
import { useApplication } from '@pixi/react';


export function BunnySprite() {
  // The Pixi.js `Sprite`
  const spriteRef = useRef(null);

  const [texture, setTexture] = useState(Texture.EMPTY);

  // Preload the sprite if it hasn't been loaded yet
  useEffect(() => {
    if (texture === Texture.EMPTY) {
      Assets
        .load('https://pixijs.com/assets/bunny.png')
        .then((result) => {
          setTexture(result);
        });
    }
  }, [texture]);

  const { app } = useApplication();

  globalThis.__PIXI_APP__ = app;

  app.stage.eventMode = 'dynamic';
  app.stage.hitArea = app.screen;


  const [position, setPosition] = useState({ x: 400, y: 100 });

  const onDragMove = useCallback((event: FederatedPointerEvent) => {
    setPosition({ x: event.x, y: event.y });
  }, []);


  const onDragEnd = useCallback(() => {
    app.stage.off('pointermove', onDragMove);
  }, [app.stage, onDragMove]);

  const onDragStart = useCallback(() => {
    app.stage.on('pointermove', onDragMove);

    app.stage.once('pointerup', onDragEnd);
  }, [app.stage, onDragEnd, onDragMove]);


  return (
    <pixiSprite
      ref={spriteRef}
      anchor={0.5}
      eventMode="static"
      onPointerDown={onDragStart}
      texture={texture}
      scale={3}
      x={position.x}
      y={position.y}
    />
  );
}
