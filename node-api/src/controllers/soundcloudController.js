const axios = require('axios');
const soundcloudService = require('../services/soundcloudService');

/**
 * Get latest uploads from a specific user
 */
const getUserUploads = async (req, res, next) => {
  try {
    const { username } = req.params;
    const { limit = 20, offset = 0 } = req.query;

    const uploads = await soundcloudService.getUserUploads(username, { limit, offset });
    
    res.json({
      success: true,
      data: uploads,
      pagination: {
        limit: parseInt(limit),
        offset: parseInt(offset),
        total: uploads.length
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get user profile information
 */
const getUserProfile = async (req, res, next) => {
  try {
    const { username } = req.params;
    
    const profile = await soundcloudService.getUserProfile(username);
    
    res.json({
      success: true,
      data: profile
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get tracks from a specific album
 */
const getAlbumTracks = async (req, res, next) => {
  try {
    const { albumId } = req.params;
    const { limit = 50, offset = 0 } = req.query;
    
    const tracks = await soundcloudService.getAlbumTracks(albumId, { limit, offset });
    
    res.json({
      success: true,
      data: tracks,
      pagination: {
        limit: parseInt(limit),
        offset: parseInt(offset),
        total: tracks.length
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Search for users, tracks, or albums
 */
const search = async (req, res, next) => {
  try {
    const { q, type = 'tracks', limit = 20, offset = 0 } = req.query;
    
    if (!q) {
      return res.status(400).json({
        success: false,
        error: 'Search query is required'
      });
    }
    
    const results = await soundcloudService.search(q, type, { limit, offset });
    
    res.json({
      success: true,
      data: results,
      pagination: {
        limit: parseInt(limit),
        offset: parseInt(offset),
        total: results.length
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUserUploads,
  getUserProfile,
  getAlbumTracks,
  search
};
