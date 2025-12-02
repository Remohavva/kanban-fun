const mongoose = require('mongoose');

const boardSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  columns: [{
    id: {
      type: String,
      required: true
    },
    title: {
      type: String,
      required: true
    }
  }]
}, {
  timestamps: true
});

// Default columns
boardSchema.pre('save', function(next) {
  if (this.isNew && (!this.columns || this.columns.length === 0)) {
    this.columns = [
      { id: 'todo', title: 'To Do' },
      { id: 'doing', title: 'Doing' },
      { id: 'done', title: 'Done' }
    ];
  }
  next();
});

module.exports = mongoose.model('Board', boardSchema);
