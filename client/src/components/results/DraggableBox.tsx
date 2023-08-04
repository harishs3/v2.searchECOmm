import React from 'react';
import { useDrag } from 'react-dnd';

const DraggableBox = ({ text, order, moveBox }) => {
  const [, drag] = useDrag(() => ({
    type: 'box',
    item: { order },
  }));

  return (
    <div ref={drag} className="w-1/6 p-4 border cursor-move">
      Box {text}
    </div>
  );
};

export default DraggableBox;
