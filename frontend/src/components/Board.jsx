import React from 'react';
import { DragDropContext } from 'react-beautiful-dnd';
import Column from './Column';

function Board({ board, tasks, onReorder, onAddTask, onEditTask }) {
  const handleDragEnd = (result) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    const updatedTasks = Array.from(tasks);
    const movedTask = updatedTasks.find(t => t._id === draggableId);
    
    if (!movedTask) return;

    // Update columnId if moved to different column
    movedTask.columnId = destination.droppableId;

    // Get tasks in destination column
    const destTasks = updatedTasks
      .filter(t => t.columnId === destination.droppableId)
      .sort((a, b) => a.order - b.order);

    // Remove moved task from its current position
    const taskIndex = destTasks.findIndex(t => t._id === draggableId);
    if (taskIndex !== -1) {
      destTasks.splice(taskIndex, 1);
    }

    // Insert at new position
    destTasks.splice(destination.index, 0, movedTask);

    // Update order values
    destTasks.forEach((task, index) => {
      task.order = index;
    });

    onReorder(updatedTasks);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {board?.columns?.map(column => (
          <Column
            key={column.id}
            column={column}
            tasks={tasks.filter(t => t.columnId === column.id).sort((a, b) => a.order - b.order)}
            onAddTask={onAddTask}
            onEditTask={onEditTask}
          />
        ))}
      </div>
    </DragDropContext>
  );
}

export default Board;
