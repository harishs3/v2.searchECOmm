import { useState } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { ItemTypes } from './ItemTypes';
import { useUser } from '@auth0/nextjs-auth0/client';
import DraggableBox from './DraggableBox';

interface DraggableBoxProps {
  label: string;
  order: number;
  weight: number;
  isSelected: boolean;
  onSelect: (order: number) => void;
  onDeselect: () => void;
  onMove: (dragIndex: number, hoverIndex: number) => void;
}


interface SidebarProps {
  onMetricSelect: (order: number) => void;
  onMetricDeselect: () => void;
  onMetricMove: (dragOrder: number, hoverOrder: number) => void;
}

const Sidebar = ({ onMetricSelect, onMetricDeselect, onMetricMove }: SidebarProps) => {
  const { user } = useUser();

  const defaultMetrics = [
    { label: 'Accuracy', order: 1, isSelected: true },
    { label: 'Price', order: 2, isSelected: true },
    { label: 'Review Ratio', order: 3, isSelected: true },
    { label: 'ECOscore', order: 4, isSelected: true },
    { label: 'Price Drop', order: 5, isSelected: true },
    { label: 'Shipping Info', order: 6, isSelected: true },
  ];

  const [metrics, setMetrics] = useState(defaultMetrics);
  const [weights, setWeights] = useState([0.4, 0.3, 0.2, 0.1, 0.1, 0.1]);

  const [, drop] = useDrop({
    accept: ItemTypes.BOX,
    hover: (item: any) => {
      if (item.order !== metrics.find((metric) => metric.order === item.order)) {
        const hoverIndex = metrics.findIndex((metric) => metric.order === item.order);
        if (hoverIndex !== -1) {
          onMetricMove(item.order, hoverIndex);
          item.order = hoverIndex;

          // Calculate updated weights for ranking
          const sortedMetrics = [...metrics].sort((a, b) => a.order - b.order);
          const newWeights = sortedMetrics.map((metric) => weights[metric.order - 1]);

          // Update the state of weights
          setWeights(newWeights);
          console.log(newWeights)
        }
      }
    },
  });

  const handleWeightChange = async () => {
    // Calculate updated weights for ranking
    const sortedMetrics = [...metrics].sort((a, b) => a.order - b.order);
    const newWeights = sortedMetrics.map((metric) => metric.label === 'Price' ? 0.1 : 0.1);

    // Call the API to rerank products with updated weights
    const response = await fetch('/api/rerank', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ user, newWeights }), // Send the search query in the request body
    });
    const productData = await response.json();
    console.log(productData);
  };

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

  const handleMetricMove = (dragOrder: number, hoverOrder: number) => {
    const updatedMetrics = [...metrics];
    const [draggedMetric] = updatedMetrics.splice(dragOrder - 1, 1);
    updatedMetrics.splice(hoverOrder, 0, draggedMetric);

    setMetrics(updatedMetrics);
    onMetricMove(dragOrder, hoverOrder);
    handleWeightChange(); // Update weights when metrics order changes
  };

  return (
    <div className="flex-shrink-0 mx-auto w-1/4">
      <div className="w-full bg-gray-200 p-4" ref={drop}>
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
