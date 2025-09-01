/**
 * Interface for SoundCloud data repository
 * Defines the contract for data access operations
 */
class ISoundCloudRepository {
  /**
   * Get user profile by username
   * @param {string} username - The username to search for
   * @returns {Promise<User>} User profile
   * @throws {Error} When user not found or API error occurs
   */
  async getUserProfile(username) {
    throw new Error('Method getUserProfile must be implemented');
  }

  /**
   * Get user uploads (tracks)
   * @param {string} username - The username
   * @param {Object} options - Query options
   * @param {number} options.limit - Number of tracks to return
   * @param {number} options.offset - Number of tracks to skip
   * @returns {Promise<Track[]>} Array of tracks
   * @throws {Error} When API error occurs
   */
  async getUserUploads(username, options = {}) {
    throw new Error('Method getUserUploads must be implemented');
  }

  /**
   * Get playlist/album tracks
   * @param {number} playlistId - The playlist ID
   * @param {Object} options - Query options
   * @param {number} options.limit - Number of tracks to return
   * @param {number} options.offset - Number of tracks to skip
   * @returns {Promise<Track[]>} Array of tracks
   * @throws {Error} When API error occurs
   */
  async getPlaylistTracks(playlistId, options = {}) {
    throw new Error('Method getPlaylistTracks must be implemented');
  }

  /**
   * Get playlist/album information
   * @param {number} playlistId - The playlist ID
   * @returns {Promise<Playlist>} Playlist information
   * @throws {Error} When playlist not found or API error occurs
   */
  async getPlaylist(playlistId) {
    throw new Error('Method getPlaylist must be implemented');
  }

  /**
   * Search for content
   * @param {string} query - Search query
   * @param {string} type - Type of content to search (tracks, users, playlists)
   * @param {Object} options - Query options
   * @param {number} options.limit - Number of results to return
   * @param {number} options.offset - Number of results to skip
   * @returns {Promise<Array>} Search results
   * @throws {Error} When API error occurs
   */
  async search(query, type, options = {}) {
    throw new Error('Method search must be implemented');
  }

  /**
   * Get track by ID
   * @param {number} trackId - The track ID
   * @returns {Promise<Track>} Track information
   * @throws {Error} When track not found or API error occurs
   */
  async getTrack(trackId) {
    throw new Error('Method getTrack must be implemented');
  }

  /**
   * Check if the repository is healthy
   * @returns {Promise<boolean>} True if healthy, false otherwise
   */
  async isHealthy() {
    throw new Error('Method isHealthy must be implemented');
  }
}

module.exports = ISoundCloudRepository;
