import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

function BoardsListPage() {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newBoardTitle, setNewBoardTitle] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBoards();
  }, []);

  const fetchBoards = async () => {
    try {
      const response = await api.get('/boards');
      setBoards(response.data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load boards');
      setLoading(false);
    }
  };

  const handleCreateBoard = async (e) => {
    e.preventDefault();
    if (!newBoardTitle.trim()) return;

    setIsCreating(true);
    try {
      const response = await api.post('/boards', { title: newBoardTitle });
      setBoards([...boards, response.data]);
      setNewBoardTitle('');
      navigate(`/board/${response.data._id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create board');
    } finally {
      setIsCreating(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-700">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">My Boards</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm glass glass-hover rounded-lg"
          >
            Logout
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleCreateBoard} className="glass rounded-xl p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Create New Board</h2>
          <div className="flex gap-3">
            <input
              type="text"
              value={newBoardTitle}
              onChange={(e) => setNewBoardTitle(e.target.value)}
              placeholder="Board title..."
              className="input-field flex-1"
              required
            />
            <button
              type="submit"
              disabled={isCreating}
              className="btn-primary px-6"
            >
              {isCreating ? 'Creating...' : 'Create'}
            </button>
          </div>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {boards.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-600">
              <p className="text-lg">No boards yet. Create your first board above!</p>
            </div>
          ) : (
            boards.map(board => (
              <div
                key={board._id}
                onClick={() => navigate(`/board/${board._id}`)}
                className="glass rounded-xl p-6 cursor-pointer glass-hover"
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {board.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {board.columns?.length || 0} columns
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Created {new Date(board.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default BoardsListPage;
