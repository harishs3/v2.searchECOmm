import React from 'react';
import { useDrag } from 'react-dnd';

interface DraggableBoxProps {
  name: string;
  index: number;
}

const DraggableBox = ({ name, index }: DraggableBoxProps) => {
  const [, drag] = useDrag(() => ({
    type: 'box',
    item: { index },
  }));

  return (
    <div ref={drag} className="w-1/6 p-4 border cursor-move">
      Box {name}
    </div>
  );
};

export default DraggableBox;
