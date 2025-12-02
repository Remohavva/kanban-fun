import React from 'react';
import { Draggable } from 'react-beautiful-dnd';

function TaskCard({ task, index, onEdit }) {
  const priorityColors = {
    low: 'bg-pastel-green',
    medium: 'bg-pastel-yellow',
    high: 'bg-pastel-peach'
  };

  const priorityColor = priorityColors[task.priority] || priorityColors.medium;

  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={() => onEdit(task)}
          className={`${priorityColor} backdrop-blur-sm border border-white/40 rounded-lg p-4 shadow-md ${
            snapshot.isDragging ? 'shadow-xl rotate-2' : ''
          } transition-all cursor-move hover:shadow-lg`}
        >
          <h3 className="font-semibold text-gray-800 mb-2">{task.title}</h3>
          
          {task.description && (
            <p className="text-sm text-gray-700 mb-2">{task.description}</p>
          )}

          <div className="flex flex-wrap gap-2 mb-2">
            {task.tags?.map((tag, i) => (
              <span
                key={i}
                className="text-xs bg-white/50 px-2 py-1 rounded-full text-gray-700"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex justify-between items-center text-xs text-gray-600">
            <span className="capitalize">{task.priority}</span>
            {task.dueDate && (
              <span>{new Date(task.dueDate).toLocaleDateString()}</span>
            )}
          </div>
        </div>
      )}
    </Draggable>
  );
}

export default TaskCard;
