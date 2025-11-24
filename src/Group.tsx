
import { type FC, useCallback, useEffect, useRef, useState } from 'react';
import { Assets, Container, FederatedPointerEvent, Sprite, Texture } from 'pixi.js';
import { useApplication } from '@pixi/react';


export const BunnyGroup: FC = () => {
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


  const [position, setPosition] = useState({ x: 100, y: 100 });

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
    <pixiContainer
      x={position.x}
      y={position.y}
      onPointerDown={onDragStart}
      eventMode="static"
    >
      {Array.from({ length: 10 }).map((_, index) => (
        <pixiSprite
          key={index}
          ref={spriteRef}
          anchor={0.5}
          eventMode="static"

          texture={texture}
          scale={3}
          x={100 * (index + 1)}
          y={100 * (index + 1)}
        />
      ))}
    </pixiContainer>

  );
};
