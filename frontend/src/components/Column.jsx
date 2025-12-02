import React from 'react';
import { Droppable } from 'react-beautiful-dnd';
import TaskCard from './TaskCard';

function Column({ column, tasks, onAddTask, onEditTask }) {
  return (
    <div className="glass rounded-xl p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">{column.title}</h2>
        <span className="text-sm text-gray-600 bg-white/50 px-2 py-1 rounded">
          {tasks.length}
        </span>
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`min-h-[200px] space-y-3 ${
              snapshot.isDraggingOver ? 'bg-white/20 rounded-lg' : ''
            }`}
          >
            {tasks.map((task, index) => (
              <TaskCard key={task._id} task={task} index={index} onEdit={onEditTask} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      <button 
        onClick={() => onAddTask(column.id)}
        className="w-full mt-4 py-2 text-sm text-gray-700 hover:bg-white/30 rounded-lg transition-colors"
      >
        + Add Task
      </button>
    </div>
  );
}

export default Column;
