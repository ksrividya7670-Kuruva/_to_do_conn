import Todo from '../models/Todo.js';

export const getAllTodos = async () => {
  return await Todo.find().sort({ createdAt: -1 });
};

export const createTodo = async (todoData) => {
  const newTodo = new Todo(todoData);
  return await newTodo.save();
};

export const updateTodo = async (id, updateData) => {
  return await Todo.findOneAndUpdate({ id }, updateData, { new: true });
};

export const deleteTodo = async (id) => {
  return await Todo.findOneAndDelete({ id });
};
