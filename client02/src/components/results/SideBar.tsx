import { useState } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { ItemTypes } from './ItemTypes';

interface DraggableBoxProps {
  label: string;
  order: number;
  weight: number;
  isSelected: boolean;
  onSelect: (order: number) => void;
  onDeselect: () => void;
  onMove: (dragIndex: number, hoverIndex: number) => void;
}

const DraggableBox = ({
  label,
  order,
  weight,
  isSelected,
  onSelect,
  onDeselect,
  onMove,
}: DraggableBoxProps) => {
  const [, drag] = useDrag({
    type: ItemTypes.BOX,
    item: { order },
  });

  const [, drop] = useDrop({
    accept: ItemTypes.BOX,
    hover: (item: any) => {
      if (item.order !== order) {
        onMove(item.order, order);
        item.order = order;
      }
    },
  });

  return (
    <div
      ref={(node) => drag(drop(node))}
      className={`border p-2 mb-2 cursor-move ${
        isSelected ? 'bg-blue-200' : 'bg-gray-200'
      }`}
      onClick={isSelected ? onDeselect : () => onSelect(order)}
    >
      {label}
    </div>
  );
};

interface SidebarProps {
  onMetricSelect: (order: number) => void;
  onMetricDeselect: () => void;
  onMetricMove: (dragIndex: number, hoverIndex: number) => void;
}

const Sidebar = ({ onMetricSelect, onMetricDeselect, onMetricMove }: SidebarProps) => {
  const [metrics, setMetrics] = useState([
    { label: 'Accuracy', order: 1, weight: 0.4, isSelected: false },
    { label: 'Price', order: 2, weight: 0.3, isSelected: false },
    { label: 'Review Ratio', order: 3, weight: 0.2, isSelected: false },
    { label: 'ECOscore', order: 4, weight: 0.1, isSelected: false },
    { label: 'Price Drop', order: 5, weight: 0.1, isSelected: false },
    { label: 'Shipping Info', order: 6, weight: 0.1, isSelected: false },
  ]);

  const handleMetricSelect = (order: number) => {
    const updatedMetrics = metrics.map((metric) =>
      metric.order === order ? { ...metric, isSelected: true } : metric
    );
    setMetrics(updatedMetrics);
    onMetricSelect(order);
  };

  const handleMetricDeselect = () => {
    const updatedMetrics = metrics.map((metric) => ({ ...metric, isSelected: false }));
    setMetrics(updatedMetrics);
    onMetricDeselect();
  };

  const handleMetricMove = (dragIndex: number, hoverIndex: number) => {
    const updatedMetrics = [...metrics];
    const [draggedMetric] = updatedMetrics.splice(dragIndex, 1);
    updatedMetrics.splice(hoverIndex, 0, draggedMetric);

    setMetrics(updatedMetrics);
    onMetricMove(dragIndex, hoverIndex);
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
          {metrics.map((metric) => (
            <DraggableBox
              key={metric.order}
              label={metric.label}
              order={metric.order}
              weight={metric.weight}
              isSelected={metric.isSelected}
              onSelect={handleMetricSelect}
              onDeselect={handleMetricDeselect}
              onMove={handleMetricMove}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
