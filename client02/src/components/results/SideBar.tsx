import { useRef } from 'react';
import { useDrag, useDrop, DropTargetMonitor } from 'react-dnd';
import { ItemTypes } from './ItemTypes';

interface DraggableBoxProps {
  name: string;
  type: string;
  isDropped: boolean;
  index: number;
  moveBox: (dragIndex: number, hoverIndex: number) => void;
}

const DraggableBox = ({ name, type, isDropped, index, moveBox }: DraggableBoxProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const [, drop] = useDrop({
    accept: type,
    hover(item: { index: number }, monitor: DropTargetMonitor) {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.index;
      const hoverIndex = isDropped ? 0 : 1; // Place dropped item at the top, otherwise, keep in the list
      if (dragIndex === hoverIndex) {
        return;
      }
      item.index = hoverIndex;
      moveBox(dragIndex, hoverIndex);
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
  const moveBox = (dragIndex: number, hoverIndex: number) => {
    // Implement the move logic here
  };

  return (
    <div className="flex-shrink-0 mx-auto w-1/4">
      <div className="w-full bg-gray-200 p-4">
        <h2 className="text-lg font-semibold mb-4">Select and Drag Metrics</h2>
        <p className="text-sm mb-2">
          Throw away metrics you don't want! <br />
          Drag and drop <i>your</i> hierarchy of importance.
        </p>
        <div>
          <DraggableBox name="Metric 1" type={ItemTypes.BOX} isDropped={false} index={0} moveBox={moveBox} />
          <DraggableBox name="Metric 2" type={ItemTypes.BOX} isDropped={false} index={1} moveBox={moveBox} />
          <DraggableBox name="Metric 3" type={ItemTypes.BOX} isDropped={false} index={2} moveBox={moveBox} />
          {/* Add more draggable boxes here */}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
