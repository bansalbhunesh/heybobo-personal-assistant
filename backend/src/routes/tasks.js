import { Router } from 'express';
import Task from '../models/Task.js';
import { auth } from '../middleware/auth.js';

const router = Router();

// GET /tasks - Get all tasks for user
router.get('/', auth, async (req, res) => {
  try {
    console.log('Getting tasks for user:', req.userId);
    
    const tasks = await Task.find({ user: req.userId })
      .sort({ createdAt: -1 })
      .lean();
    
    console.log(`Found ${tasks.length} tasks for user`);
    
    res.json({
      success: true,
      tasks: tasks
    });
    
  } catch (error) {
    console.error('Error getting tasks:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tasks'
    });
  }
});

// POST /tasks - Create new task
router.post('/', auth, async (req, res) => {
  try {
    console.log('Creating task for user:', req.userId, req.body);
    
    const { title, time, status } = req.body;
    
    // Validation
    if (!title || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Task title is required'
      });
    }
    
    // Set default time (1 hour from now) if not provided
    const taskTime = time ? new Date(time) : new Date(Date.now() + 60 * 60 * 1000);
    
    // Create task
    const task = await Task.create({
      user: req.userId,
      title: title.trim(),
      time: taskTime,
      status: status || 'Pending'
    });
    
    console.log('Task created successfully:', task._id);
    
    res.status(201).json({
      success: true,
      task: task
    });
    
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create task'
    });
  }
});

// PUT /tasks/:id - Update task
router.put('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, time, status } = req.body;
    
    console.log('Updating task:', id, req.body);
    
    // Build update object
    const updateData = {};
    if (title !== undefined) updateData.title = title.trim();
    if (time !== undefined) updateData.time = new Date(time);
    if (status !== undefined) updateData.status = status;
    
    // Validate status
    if (status && !['Pending', 'Completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be either Pending or Completed'
      });
    }
    
    const updatedTask = await Task.findOneAndUpdate(
      { _id: id, user: req.userId },
      { $set: updateData },
      { new: true, runValidators: true }
    );
    
    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    console.log('Task updated successfully:', updatedTask._id);
    
    res.json({
      success: true,
      task: updatedTask
    });
    
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update task'
    });
  }
});

// DELETE /tasks/:id - Delete task
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    
    console.log('Deleting task:', id);
    
    const deletedTask = await Task.findOneAndDelete({ 
      _id: id, 
      user: req.userId 
    });
    
    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    console.log('Task deleted successfully:', id);
    
    res.json({
      success: true,
      message: 'Task deleted successfully',
      taskId: id
    });
    
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete task'
    });
  }
});

// GET /tasks/stats - Get task statistics
router.get('/stats', auth, async (req, res) => {
  try {
    const totalTasks = await Task.countDocuments({ user: req.userId });
    const pendingTasks = await Task.countDocuments({ 
      user: req.userId, 
      status: 'Pending' 
    });
    const completedTasks = await Task.countDocuments({ 
      user: req.userId, 
      status: 'Completed' 
    });
    
    res.json({
      success: true,
      stats: {
        total: totalTasks,
        pending: pendingTasks,
        completed: completedTasks
      }
    });
    
  } catch (error) {
    console.error('Error getting task stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch task statistics'
    });
  }
});

export default router;
