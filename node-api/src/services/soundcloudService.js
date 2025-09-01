const axios = require('axios');

class SoundCloudService {
  constructor() {
    this.baseURL = 'https://api.soundcloud.com';
    this.clientId = process.env.SOUNDCLOUD_CLIENT_ID;
    
    if (!this.clientId) {
      console.warn('⚠️  SOUNDCLOUD_CLIENT_ID not found in environment variables');
    }
  }

  /**
   * Make a request to SoundCloud API
   */
  async makeRequest(endpoint, params = {}) {
    try {
      const url = `${this.baseURL}${endpoint}`;
      const queryParams = new URLSearchParams({
        client_id: this.clientId,
        ...params
      });

      const response = await axios.get(`${url}?${queryParams}`);
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new Error(`SoundCloud API Error: ${error.response.status} - ${error.response.data?.message || 'Unknown error'}`);
      }
      throw new Error(`Network Error: ${error.message}`);
    }
  }

  /**
   * Get user profile by username
   */
  async getUserProfile(username) {
    const users = await this.makeRequest('/users', { q: username, limit: 1 });
    
    if (!users || users.length === 0) {
      throw new Error(`User '${username}' not found`);
    }
    
    return users[0];
  }

  /**
   * Get user uploads (tracks)
   */
  async getUserUploads(username, options = {}) {
    const { limit = 20, offset = 0 } = options;
    
    // First get user profile to get user ID
    const userProfile = await this.getUserProfile(username);
    
    // Then get user's tracks
    const tracks = await this.makeRequest(`/users/${userProfile.id}/tracks`, {
      limit,
      offset
    });
    
    return tracks || [];
  }

  /**
   * Get album tracks by album ID
   */
  async getAlbumTracks(albumId, options = {}) {
    const { limit = 50, offset = 0 } = options;
    
    const tracks = await this.makeRequest(`/playlists/${albumId}/tracks`, {
      limit,
      offset
    });
    
    return tracks || [];
  }

  /**
   * Search for content
   */
  async search(query, type = 'tracks', options = {}) {
    const { limit = 20, offset = 0 } = options;
    
    const results = await this.makeRequest(`/${type}`, {
      q: query,
      limit,
      offset
    });
    
    return results || [];
  }

  /**
   * Get track details by ID
   */
  async getTrack(trackId) {
    return await this.makeRequest(`/tracks/${trackId}`);
  }

  /**
   * Get playlist/album details by ID
   */
  async getPlaylist(playlistId) {
    return await this.makeRequest(`/playlists/${playlistId}`);
  }
}

module.exports = new SoundCloudService();
