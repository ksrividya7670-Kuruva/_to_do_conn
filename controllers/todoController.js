import * as todoService from '../services/todoService.js';

export const getTodos = async (req, res) => {
  try {
    const todos = await todoService.getAllTodos();
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
};

export const createTodo = async (req, res) => {
  const { todo, completed } = req.body;

  if (!todo || typeof todo !== 'string') {
    return res.status(400).json({ error: 'Invalid todo. Must be a non-empty string.' });
  }

  try {
    const newTodoData = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`, // Consistent with old logic
      todo: todo.trim(),
      completed: completed || false
    };

    const newTodo = await todoService.createTodo(newTodoData);
    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create todo' });
  }
};

export const updateTodo = async (req, res) => {
  const { id } = req.params;
  const { todo, completed } = req.body;

  const updateData = {};
  if (todo !== undefined) updateData.todo = todo;
  if (completed !== undefined) updateData.completed = completed;

  try {
    const updatedTodo = await todoService.updateTodo(id, updateData);
    if (!updatedTodo) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    res.json(updatedTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
};

export const deleteTodo = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedTodo = await todoService.deleteTodo(id);
    if (!deletedTodo) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    res.json(deletedTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
};
