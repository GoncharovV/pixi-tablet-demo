import { useCallback, useState } from 'react';
import { type FederatedPointerEvent } from 'pixi.js';
import { useApplication } from '@pixi/react';

import { useDrag } from '../useDrag';
import { Chair } from './Chair';


export const Table = (props: { x: number; y: number; }) => {
  const [isHovered, setIsHover] = useState(false);


  const { onDragStart, position } = useDrag(props);

  return (
    <pixiContainer
      x={position.x}
      y={position.y}
      eventMode="static"
      onPointerDown={onDragStart}
      onPointerOver={() => setIsHover(true)}
      onPointerOut={() => setIsHover(false)}

    >
      <pixiGraphics
        eventMode="static"
        draw={(g) => {
          g.clear();

          g.roundRect(0, 0, 100, 100, 8).fill(isHovered ? '#484A52' : '#282A32');

          if (isHovered) {
            g.stroke('coral');
          }
        }}
      />

      {isHovered && (
        <pixiGraphics
          draw={(g) => {
            g.clear();


            g.roundRect(-40, -40, 180, 180, 8).stroke('coral');
          }}
        />
      )}

      <Chair
        x={130}
        y={20}
        height={20}
        width={60}
        rotation={Math.PI / 2}
      />

      <Chair
        x={-30}
        y={80}
        height={20}
        width={60}
        rotation={-Math.PI / 2}
      />

      <Chair
        x={24}
        y={-30}
        height={20}
        width={60}
      />

      <Chair
        x={80}
        y={130}
        height={20}
        width={60}
        rotation={Math.PI}
      />

      <pixiText
        text={`${props.x}, ${props.y}`}
        ref={(ref) => {
          if (ref) ref.style = { fontSize: 18, fill: 'white' };
        }}
        x={10}
        y={40}
      />
    </pixiContainer>
  );
};
