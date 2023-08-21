import React, { useState } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { ItemTypes } from './ItemTypes';
import { useUser } from '@auth0/nextjs-auth0/client';

interface DraggableBoxProps {
  label: string;
  order: number;
  isSelected: boolean;
  onSelect: (order: number) => void;
  onDeselect: () => void;
  onMove: (dragOrder: number, hoverOrder: number) => void;
}

const DraggableBox = ({
  label,
  order,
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
export default DraggableBox;
