const Task = require('../models/Task');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

exports.createTask = catchAsync(async (req, res) => {
  const task = await Task.create({
    title: req.body.title,
    user: req.user.id
  });
  res.status(201).json(task);
});

exports.getTasks = catchAsync(async (req, res) => {
  const tasks = await Task.find({ user: req.user.id });
  res.json(tasks);
});

exports.deleteTask = catchAsync(async (req, res, next) => {
  const task = await Task.findById(req.params.id);
  if (!task || task.user.toString() !== req.user.id) {
    return next(new AppError('Not allowed', 403));
  }
  await task.deleteOne();
  res.status(204).send();
});
