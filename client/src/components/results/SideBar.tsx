import { useRef } from 'react';
import { useDrag, useDrop, DropTargetMonitor } from 'react-dnd';
import { ItemTypes } from './ItemTypes';

const DraggableBox = ({ name, type, isDropped }) => {
  const ref = useRef(null);

  const [, drop] = useDrop({
    accept: type,
    hover(item, monitor) {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.index;
      const hoverIndex = isDropped ? 0 : 1; // Place dropped item at the top, otherwise, keep in the list
      if (dragIndex === hoverIndex) {
        return;
      }
      item.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type,
    item: { name, type, index: isDropped ? 0 : 1 },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const opacity = isDragging ? 0.4 : 1;
  drag(drop(ref));

  return (
    <div ref={ref} className="bg-blue-200 p-2 mb-2" style={{ opacity }}>
      {name}
    </div>
  );
};

const Sidebar = () => {
  return (
    <div className="w-1/4 bg-gray-200 p-4">
      <h2 className="text-lg font-semibold mb-4">Select and Drag Metrics</h2>
      <p className="text-sm mb-2">
        Throw away metrics you don't want! <br />
        Drag and drop <i>your</i> hierarchy of importance.
      </p>
      <div>
        <DraggableBox name="Metric 1" type={ItemTypes.BOX} isDropped={false} />
        <DraggableBox name="Metric 2" type={ItemTypes.BOX} isDropped={false} />
        <DraggableBox name="Metric 3" type={ItemTypes.BOX} isDropped={false} />
        {/* Add more draggable boxes here */}
      </div>
    </div>
  );
};

export default Sidebar;
