import React, { useState } from 'react';
import Draggable from 'react-draggable';

const DraggableBox = ({ children }) => {
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);

  return (
    <Draggable
      draggable={true}
      onDrag={(e, data) => {
        setX(data.x);
        setY(data.y);
      }}
    >
      <div style={{ position: 'absolute', left: x, top: y }}>{children}</div>
    </Draggable>
  );
};

export default DraggableBox;