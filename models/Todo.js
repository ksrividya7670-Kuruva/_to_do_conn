import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  todo: {
    type: String,
    required: true,
    trim: true
  },
  completed: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

const Todo = mongoose.model('Todo', todoSchema);

export default Todo;
