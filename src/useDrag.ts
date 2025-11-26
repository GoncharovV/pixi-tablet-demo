import { useCallback, useRef, useState } from 'react';
import { type FederatedPointerEvent } from 'pixi.js';
import { useApplication } from '@pixi/react';


export function useDrag({ x, y }: { x: number; y: number; }) {
  const { app } = useApplication();


  const [position, setPosition] = useState({ x, y });

  const onDragMove = useCallback((event: FederatedPointerEvent) => {
    setPosition({ x: event.x - 50, y: event.y - 40});
  }, []);


  const onDragEnd = useCallback(() => {
    app.stage.off('pointermove', onDragMove);
  }, [app.stage, onDragMove]);

  const onDragStart = useCallback((event: FederatedPointerEvent) => {
    app.stage.on('pointermove', onDragMove);

    app.stage.once('pointerup', onDragEnd);
  }, [app.stage, onDragEnd, onDragMove]);

  return {
    position,
    onDragStart,
  };
}
