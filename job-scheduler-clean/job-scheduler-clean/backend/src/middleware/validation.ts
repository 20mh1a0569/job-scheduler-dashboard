import { body, param, query, validationResult } from 'express-validator';
import express from 'express';
import { AppError } from './errorHandler';
import { Priority, Status } from '../utils/types';

export const handleValidationErrors = (req: any, res: any, next: any) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map((error: any) => error.msg).join(', ');
    throw new AppError(errorMessages, 400);
  }
  next();
};

// Job creation validation
export const createJobValidation = [
  body('taskName')
    .trim()
    .isLength({ min: 1, max: 255 })
    .withMessage('Task name must be between 1 and 255 characters'),
  
  body('payload')
    .isObject()
    .withMessage('Payload must be a valid JSON object'),
  
  body('priority')
    .isIn(Object.values(Priority))
    .withMessage(`Priority must be one of: ${Object.values(Priority).join(', ')}`),
  
  handleValidationErrors
];

// Job ID validation
export const jobIdValidation = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Job ID must be a positive integer'),
  
  handleValidationErrors
];

// Job listing validation
export const jobListValidation = [
  query('status')
    .optional()
    .isIn(Object.values(Status))
    .withMessage(`Status must be one of: ${Object.values(Status).join(', ')}`),
  
  query('priority')
    .optional()
    .isIn(Object.values(Priority))
    .withMessage(`Priority must be one of: ${Object.values(Priority).join(', ')}`),
  
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  
  handleValidationErrors
];