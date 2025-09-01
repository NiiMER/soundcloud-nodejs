const Track = require('../../domain/entities/Track');
const User = require('../../domain/entities/User');
const Playlist = require('../../domain/entities/Playlist');

class SoundCloudService {
  constructor(soundCloudRepository) {
    if (!soundCloudRepository) {
      throw new Error('SoundCloudRepository is required');
    }
    this.repository = soundCloudRepository;
  }

  /**
   * Get user profile with enhanced data
   * @param {string} username - The username to search for
   * @returns {Promise<User>} Enhanced user profile
   */
  async getUserProfile(username) {
    try {
      if (!username || typeof username !== 'string') {
        throw new Error('Username must be a non-empty string');
      }

      const userData = await this.repository.getUserProfile(username);
      return new User(userData);
    } catch (error) {
      throw new Error(`Failed to get user profile: ${error.message}`);
    }
  }

  /**
   * Get user uploads with enhanced track data
   * @param {string} username - The username
   * @param {Object} options - Query options
   * @returns {Promise<Track[]>} Array of enhanced tracks
   */
  async getUserUploads(username, options = {}) {
    try {
      if (!username || typeof username !== 'string') {
        throw new Error('Username must be a non-empty string');
      }

      const { limit = 20, offset = 0 } = options;
      
      if (limit < 1 || limit > 100) {
        throw new Error('Limit must be between 1 and 100');
      }
      
      if (offset < 0) {
        throw new Error('Offset must be non-negative');
      }

      const tracksData = await this.repository.getUserUploads(username, { limit, offset });
      return tracksData.map(trackData => new Track(trackData));
    } catch (error) {
      throw new Error(`Failed to get user uploads: ${error.message}`);
    }
  }

  /**
   * Get playlist tracks with enhanced data
   * @param {number} playlistId - The playlist ID
   * @param {Object} options - Query options
   * @returns {Promise<Track[]>} Array of enhanced tracks
   */
  async getPlaylistTracks(playlistId, options = {}) {
    try {
      if (!playlistId || typeof playlistId !== 'number' || playlistId <= 0) {
        throw new Error('Playlist ID must be a positive number');
      }

      const { limit = 50, offset = 0 } = options;
      
      if (limit < 1 || limit > 100) {
        throw new Error('Limit must be between 1 and 100');
      }
      
      if (offset < 0) {
        throw new Error('Offset must be non-negative');
      }

      const tracksData = await this.repository.getPlaylistTracks(playlistId, { limit, offset });
      return tracksData.map(trackData => new Track(trackData));
    } catch (error) {
      throw new Error(`Failed to get playlist tracks: ${error.message}`);
    }
  }

  /**
   * Get playlist information with enhanced data
   * @param {number} playlistId - The playlist ID
   * @returns {Promise<Playlist>} Enhanced playlist information
   */
  async getPlaylist(playlistId) {
    try {
      if (!playlistId || typeof playlistId !== 'number' || playlistId <= 0) {
        throw new Error('Playlist ID must be a positive number');
      }

      const playlistData = await this.repository.getPlaylist(playlistId);
      return new Playlist(playlistData);
    } catch (error) {
      throw new Error(`Failed to get playlist: ${error.message}`);
    }
  }

  /**
   * Search for content with enhanced results
   * @param {string} query - Search query
   * @param {string} type - Type of content
   * @param {Object} options - Query options
   * @returns {Promise<Array>} Enhanced search results
   */
  async search(query, type = 'tracks', options = {}) {
    try {
      if (!query || typeof query !== 'string' || query.trim().length === 0) {
        throw new Error('Search query must be a non-empty string');
      }

      const validTypes = ['tracks', 'users', 'playlists'];
      if (!validTypes.includes(type)) {
        throw new Error(`Invalid search type. Must be one of: ${validTypes.join(', ')}`);
      }

      const { limit = 20, offset = 0 } = options;
      
      if (limit < 1 || limit > 100) {
        throw new Error('Limit must be between 1 and 100');
      }
      
      if (offset < 0) {
        throw new Error('Offset must be non-negative');
      }

      const results = await this.repository.search(query, type, { limit, offset });
      
      // Enhance results based on type
      switch (type) {
        case 'tracks':
          return results.map(trackData => new Track(trackData));
        case 'users':
          return results.map(userData => new User(userData));
        case 'playlists':
          return results.map(playlistData => new Playlist(playlistData));
        default:
          return results;
      }
    } catch (error) {
      throw new Error(`Search failed: ${error.message}`);
    }
  }

  /**
   * Get track by ID with enhanced data
   * @param {number} trackId - The track ID
   * @returns {Promise<Track>} Enhanced track information
   */
  async getTrack(trackId) {
    try {
      if (!trackId || typeof trackId !== 'number' || trackId <= 0) {
        throw new Error('Track ID must be a positive number');
      }

      const trackData = await this.repository.getTrack(trackId);
      return new Track(trackData);
    } catch (error) {
      throw new Error(`Failed to get track: ${error.message}`);
    }
  }

  /**
   * Get popular tracks from a user
   * @param {string} username - The username
   * @param {number} limit - Number of tracks to return
   * @returns {Promise<Track[]>} Array of popular tracks
   */
  async getUserPopularTracks(username, limit = 10) {
    try {
      const tracks = await this.getUserUploads(username, { limit: 100, offset: 0 });
      const popularTracks = tracks.filter(track => track.isPopular());
      return popularTracks.slice(0, limit);
    } catch (error) {
      throw new Error(`Failed to get popular tracks: ${error.message}`);
    }
  }

  /**
   * Get recent tracks from a user
   * @param {string} username - The username
   * @param {number} limit - Number of tracks to return
   * @returns {Promise<Track[]>} Array of recent tracks
   */
  async getUserRecentTracks(username, limit = 10) {
    try {
      const tracks = await this.getUserUploads(username, { limit, offset: 0 });
      return tracks.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    } catch (error) {
      throw new Error(`Failed to get recent tracks: ${error.message}`);
    }
  }

  /**
   * Check service health
   * @returns {Promise<Object>} Health status
   */
  async getHealthStatus() {
    try {
      const isHealthy = await this.repository.isHealthy();
      return {
        status: isHealthy ? 'healthy' : 'unhealthy',
        timestamp: new Date().toISOString(),
        service: 'SoundCloudService'
      };
    } catch (error) {
      return {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        service: 'SoundCloudService',
        error: error.message
      };
    }
  }
}

module.exports = SoundCloudService;
