const express = require('express');
const soundcloudController = require('../controllers/soundcloudController');

const router = express.Router();

/**
 * @route GET /api/soundcloud/user/:username/uploads
 * @desc Get latest uploads from a specific user
 * @access Public
 */
router.get('/user/:username/uploads', soundcloudController.getUserUploads);

/**
 * @route GET /api/soundcloud/user/:username
 * @desc Get user profile information
 * @access Public
 */
router.get('/user/:username', soundcloudController.getUserProfile);

/**
 * @route GET /api/soundcloud/album/:albumId
 * @desc Get tracks from a specific album
 * @access Public
 */
router.get('/album/:albumId', soundcloudController.getAlbumTracks);

/**
 * @route GET /api/soundcloud/search
 * @desc Search for users, tracks, or albums
 * @access Public
 */
router.get('/search', soundcloudController.search);

module.exports = router;
