import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/api';
import Board from '../components/Board';
import TaskModal from '../components/TaskModal';

function BoardPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [board, setBoard] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [selectedColumnId, setSelectedColumnId] = useState(null);

  useEffect(() => {
    fetchBoard();
  }, [id]);

  const fetchBoard = async () => {
    try {
      const response = await api.get(`/boards/${id}`);
      setBoard(response.data.board);
      setTasks(response.data.tasks);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load board');
      setLoading(false);
    }
  };

  const handleReorder = async (updatedTasks) => {
    const previousTasks = [...tasks];
    setTasks(updatedTasks);

    try {
      const reorderData = updatedTasks.map(task => ({
        id: task._id,
        columnId: task.columnId,
        order: task.order
      }));

      await api.put('/tasks/reorder', { tasks: reorderData });
    } catch (err) {
      // Rollback on failure
      setTasks(previousTasks);
      console.error('Reorder failed:', err);
    }
  };

  const handleAddTask = (columnId) => {
    setSelectedTask(null);
    setSelectedColumnId(columnId);
    setIsModalOpen(true);
  };

  const handleEditTask = (task) => {
    setSelectedTask(task);
    setSelectedColumnId(task.columnId);
    setIsModalOpen(true);
  };

  const handleTaskCreated = (task, deletedTaskId) => {
    if (deletedTaskId) {
      // Task was deleted
      setTasks(tasks.filter(t => t._id !== deletedTaskId));
    } else if (selectedTask) {
      // Task was updated
      setTasks(tasks.map(t => t._id === task._id ? task : t));
    } else {
      // New task was created
      setTasks([...tasks, task]);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-700">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate('/boards')}
            className="px-4 py-2 glass glass-hover rounded-lg text-gray-700"
          >
            ← Back to Boards
          </button>
          <h1 className="text-3xl font-bold text-gray-800">
            {board?.title || 'Board'}
          </h1>
        </div>
        <Board 
          board={board} 
          tasks={tasks} 
          onReorder={handleReorder}
          onAddTask={handleAddTask}
          onEditTask={handleEditTask}
        />
        <TaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onTaskCreated={handleTaskCreated}
          task={selectedTask}
          boardId={id}
          columnId={selectedColumnId}
        />
      </div>
    </div>
  );
}

export default BoardPage;
