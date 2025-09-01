/**
 * Global error handling middleware
 */
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Default error
  let statusCode = 500;
  let message = 'Internal Server Error';

  // Handle specific error types
  if (err.message.includes('not found')) {
    statusCode = 404;
    message = err.message;
  } else if (err.message.includes('SoundCloud API Error')) {
    statusCode = err.message.includes('401') ? 401 : 
                 err.message.includes('403') ? 403 : 
                 err.message.includes('404') ? 404 : 
                 err.message.includes('429') ? 429 : 500;
    message = err.message;
  } else if (err.message.includes('Network Error')) {
    statusCode = 503;
    message = 'Service temporarily unavailable';
  }

  // Send error response
  res.status(statusCode).json({
    success: false,
    error: {
      message,
      statusCode,
      timestamp: new Date().toISOString()
    }
  });
};

module.exports = errorHandler;
