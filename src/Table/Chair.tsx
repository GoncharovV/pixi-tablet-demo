import { type FC, useEffect, useState } from 'react';
import { Assets, Container, Sprite, Texture } from 'pixi.js';
import { extend, type PixiReactElementProps } from '@pixi/react';


export const Chair: FC<PixiReactElementProps<typeof Sprite>> = (props) => {
  const [texture, setTexture] = useState(Texture.EMPTY);

  // Preload the sprite if it hasn't been loaded yet
  useEffect(() => {
    if (texture === Texture.EMPTY) {
      Assets
        .load('chair.png')
        .then((result) => {
          setTexture(result);
        });
    }
  }, [texture]);

  return (
    <pixiContainer>
      <pixiSprite texture={texture} {...props} />
    </pixiContainer>
  );
};
