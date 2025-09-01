<script>
  import { Link } from 'svelte-routing';
  import axios from 'axios';
  
  let searchQuery = '';
  let searchType = 'tracks';
  let searchResults = [];
  let loading = false;
  let error = null;
  let hasSearched = false;
  
  const API_BASE = 'http://localhost:3001/api';
  
  const searchTypes = [
    { value: 'tracks', label: 'Tracks', icon: '🎵' },
    { value: 'users', label: 'Users', icon: '👤' },
    { value: 'playlists', label: 'Albums/Playlists', icon: '💿' }
  ];
  
  async function performSearch() {
    if (!searchQuery.trim()) return;
    
    try {
      loading = true;
      error = null;
      hasSearched = true;
      
      const response = await axios.get(`${API_BASE}/soundcloud/search`, {
        params: {
          q: searchQuery,
          type: searchType,
          limit: 50
        }
      });
      
      searchResults = response.data.data;
      
    } catch (err) {
      error = err.response?.data?.error?.message || err.message || 'Search failed';
      searchResults = [];
    } finally {
      loading = false;
    }
  }
  
  function handleSearch() {
    performSearch();
  }
  
  function handleKeyPress(event) {
    if (event.key === 'Enter') {
      performSearch();
    }
  }
  
  function formatDuration(duration) {
    if (!duration) return 'Unknown';
    const minutes = Math.floor(duration / 60000);
    const seconds = Math.floor((duration % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
  
  function formatDate(dateString) {
    if (!dateString) return 'Unknown';
    return new Date(dateString).toLocaleDateString();
  }
</script>

<div class="search-page">
  <div class="search-header">
    <h1>🔍 Search SoundCloud</h1>
    <p>Discover music, artists, and albums</p>
  </div>
  
  <div class="search-form">
    <div class="search-input-group">
      <input
        type="text"
        bind:value={searchQuery}
        on:keypress={handleKeyPress}
        placeholder="Search for artists, tracks, or albums..."
        class="search-input"
      />
      <select bind:value={searchType} class="search-type-select">
        {#each searchTypes as type}
          <option value={type.value}>{type.icon} {type.label}</option>
        {/each}
      </select>
      <button on:click={handleSearch} class="btn btn-primary" disabled={loading}>
        {loading ? '🔍 Searching...' : '🔍 Search'}
      </button>
    </div>
  </div>
  
  {#if error}
    <div class="error">
      <h3>❌ Error</h3>
      <p>{error}</p>
    </div>
  {/if}
  
  {#if hasSearched && !loading}
    <div class="search-results">
      <h2>Search Results for "{searchQuery}"</h2>
      
      {#if searchResults.length === 0}
        <div class="no-results">
          <p>No {searchType} found for "{searchQuery}"</p>
          <p>Try a different search term or search type</p>
        </div>
      {:else}
        <div class="results-info">
          <p>Found {searchResults.length} {searchType}</p>
        </div>
        
        {#if searchType === 'tracks'}
          <div class="tracks-grid">
            {#each searchResults as track}
              <div class="track-card">
                {#if track.artwork_url}
                  <img src={track.artwork_url} alt="{track.title}" class="track-artwork" />
                {:else}
                  <div class="track-artwork-placeholder">
                    <span>🎵</span>
                  </div>
                {/if}
                
                <div class="track-info">
                  <h3 class="track-title">{track.title}</h3>
                  {#if track.user && track.user.username}
                    <p class="track-artist">
                      <Link to="/user/{track.user.username}/uploads" class="artist-link">
                        by {track.user.username}
                      </Link>
                    </p>
                  {/if}
                  <p class="track-duration">{formatDuration(track.duration)}</p>
                  {#if track.genre}
                    <span class="track-genre">{track.genre}</span>
                  {/if}
                </div>
                
                <div class="track-actions">
                  <a href={track.permalink_url} target="_blank" rel="noopener noreferrer" class="btn btn-play">
                    ▶️ Play
                  </a>
                </div>
              </div>
            {/each}
          </div>
        {:else if searchType === 'users'}
          <div class="users-grid">
            {#each searchResults as user}
              <div class="user-card">
                {#if user.avatar_url}
                  <img src={user.avatar_url} alt="{user.username}" class="user-avatar" />
                {:else}
                  <div class="user-avatar-placeholder">
                    <span>👤</span>
                  </div>
                {/if}
                
                <div class="user-info">
                  <h3 class="user-name">{user.username}</h3>
                  {#if user.full_name}
                    <p class="user-full-name">{user.full_name}</p>
                  {/if}
                  {#if user.description}
                    <p class="user-bio">{user.description.substring(0, 100)}...</p>
                  {/if}
                  
                  <div class="user-stats">
                    <span class="stat">
                      <strong>{user.track_count || 0}</strong> tracks
                    </span>
                    <span class="stat">
                      <strong>{user.followers_count || 0}</strong> followers
                    </span>
                  </div>
                </div>
                
                <div class="user-actions">
                  <Link to="/user/{user.username}/uploads" class="btn btn-primary">
                    View Uploads
                  </Link>
                </div>
              </div>
            {/each}
          </div>
        {:else if searchType === 'playlists'}
          <div class="playlists-grid">
            {#each searchResults as playlist}
              <div class="playlist-card">
                {#if playlist.artwork_url}
                  <img src={playlist.artwork_url} alt="{playlist.title}" class="playlist-artwork" />
                {:else}
                  <div class="playlist-artwork-placeholder">
                    <span>💿</span>
                  </div>
                {/if}
                
                <div class="playlist-info">
                  <h3 class="playlist-title">{playlist.title}</h3>
                  {#if playlist.user && playlist.user.username}
                    <p class="playlist-creator">
                      <Link to="/user/{playlist.user.username}/uploads" class="creator-link">
                        by {playlist.user.username}
                      </Link>
                    </p>
                  {/if}
                  {#if playlist.description}
                    <p class="playlist-description">{playlist.description.substring(0, 100)}...</p>
                  {/if}
                  
                  <div class="playlist-stats">
                    <span class="stat">
                      <strong>{playlist.track_count || 0}</strong> tracks
                    </span>
                    {#if playlist.duration}
                      <span class="stat">
                        <strong>{formatDuration(playlist.duration)}</strong> total
                      </span>
                    {/if}
                  </div>
                </div>
                
                <div class="playlist-actions">
                  <Link to="/album/{playlist.id}" class="btn btn-primary">
                    View Tracks
                  </Link>
                </div>
              </div>
            {/each}
          </div>
        {/if}
      {/if}
    </div>
  {/if}
  
  <div class="back-link">
    <Link to="/" class="btn btn-secondary">← Back to Home</Link>
  </div>
</div>

<style>
  .search-page {
    color: white;
  }
  
  .search-header {
    text-align: center;
    margin-bottom: 3rem;
  }
  
  .search-header h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
    background: linear-gradient(45deg, #fff, #f0f0f0);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .search-header p {
    font-size: 1.2rem;
    opacity: 0.9;
  }
  
  .search-form {
    margin-bottom: 3rem;
  }
  
  .search-input-group {
    display: flex;
    gap: 1rem;
    max-width: 800px;
    margin: 0 auto;
  }
  
  .search-input {
    flex: 1;
    padding: 1rem 1.5rem;
    border: none;
    border-radius: 25px;
    font-size: 1.1rem;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .search-input::placeholder {
    color: rgba(255, 255, 255, 0.7);
  }
  
  .search-input:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.3);
  }
  
  .search-type-select {
    padding: 1rem 1.5rem;
    border: none;
    border-radius: 25px;
    font-size: 1rem;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.2);
    cursor: pointer;
  }
  
  .search-type-select option {
    background: #333;
    color: white;
  }
  
  .btn {
    display: inline-block;
    padding: 1rem 2rem;
    text-decoration: none;
    border-radius: 25px;
    font-weight: 600;
    transition: all 0.3s ease;
    border: none;
    cursor: pointer;
    font-size: 1rem;
    white-space: nowrap;
  }
  
  .btn-primary {
    background: linear-gradient(45deg, #667eea, #764ba2);
    color: white;
  }
  
  .btn-primary:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  }
  
  .btn-primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  .error {
    text-align: center;
    padding: 2rem;
    background: rgba(255, 0, 0, 0.1);
    border-radius: 20px;
    margin: 2rem 0;
  }
  
  .search-results {
    margin-bottom: 3rem;
  }
  
  .search-results h2 {
    text-align: center;
    font-size: 2rem;
    margin-bottom: 2rem;
  }
  
  .results-info {
    text-align: center;
    margin-bottom: 2rem;
    opacity: 0.8;
  }
  
  .no-results {
    text-align: center;
    padding: 4rem 0;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 20px;
  }
  
  .no-results p {
    margin-bottom: 0.5rem;
  }
  
  /* Tracks Grid */
  .tracks-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 2rem;
  }
  
  .track-card {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    padding: 1.5rem;
    transition: transform 0.3s ease;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .track-card:hover {
    transform: translateY(-5px);
  }
  
  .track-artwork {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 15px;
    margin-bottom: 1rem;
  }
  
  .track-artwork-placeholder {
    width: 100%;
    height: 200px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 4rem;
    margin-bottom: 1rem;
  }
  
  .track-title {
    font-size: 1.3rem;
    margin-bottom: 0.5rem;
    color: white;
  }
  
  .track-artist {
    margin-bottom: 0.5rem;
    opacity: 0.8;
  }
  
  .artist-link {
    color: #667eea;
    text-decoration: none;
  }
  
  .artist-link:hover {
    text-decoration: underline;
  }
  
  .track-duration {
    opacity: 0.8;
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
  }
  
  .track-genre {
    display: inline-block;
    background: rgba(102, 126, 234, 0.3);
    padding: 0.3rem 0.8rem;
    border-radius: 15px;
    font-size: 0.8rem;
  }
  
  .track-actions {
    text-align: center;
    margin-top: 1rem;
  }
  
  .btn-play {
    background: linear-gradient(45deg, #667eea, #764ba2);
    color: white;
    width: 100%;
  }
  
  /* Users Grid */
  .users-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 2rem;
  }
  
  .user-card {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    padding: 2rem;
    transition: transform 0.3s ease;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .user-card:hover {
    transform: translateY(-5px);
  }
  
  .user-avatar {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    object-fit: cover;
    margin: 0 auto 1.5rem;
    display: block;
  }
  
  .user-avatar-placeholder {
    width: 100px;
    height: 100px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3rem;
    margin: 0 auto 1.5rem;
  }
  
  .user-info {
    text-align: center;
    margin-bottom: 1.5rem;
  }
  
  .user-name {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    color: white;
  }
  
  .user-full-name {
    opacity: 0.8;
    margin-bottom: 1rem;
  }
  
  .user-bio {
    opacity: 0.9;
    line-height: 1.5;
    margin-bottom: 1rem;
  }
  
  .user-stats {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 1rem;
  }
  
  .stat {
    background: rgba(255, 255, 255, 0.1);
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
  }
  
  .user-actions {
    text-align: center;
  }
  
  /* Playlists Grid */
  .playlists-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 2rem;
  }
  
  .playlist-card {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    padding: 1.5rem;
    transition: transform 0.3s ease;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .playlist-card:hover {
    transform: translateY(-5px);
  }
  
  .playlist-artwork {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 15px;
    margin-bottom: 1rem;
  }
  
  .playlist-artwork-placeholder {
    width: 100%;
    height: 200px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 4rem;
    margin-bottom: 1rem;
  }
  
  .playlist-title {
    font-size: 1.3rem;
    margin-bottom: 0.5rem;
    color: white;
  }
  
  .playlist-creator {
    margin-bottom: 0.5rem;
    opacity: 0.8;
  }
  
  .creator-link {
    color: #667eea;
    text-decoration: none;
  }
  
  .creator-link:hover {
    text-decoration: underline;
  }
  
  .playlist-description {
    opacity: 0.9;
    line-height: 1.5;
    margin-bottom: 1rem;
  }
  
  .playlist-stats {
    display: flex;
    gap: 1rem;
    margin-bottom: 1rem;
  }
  
  .playlist-actions {
    text-align: center;
  }
  
  .btn-secondary {
    background: rgba(255, 255, 255, 0.2);
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.3);
  }
  
  .btn-secondary:hover {
    background: rgba(255, 255, 255, 0.3);
  }
  
  .back-link {
    text-align: center;
    margin-top: 2rem;
  }
  
  @media (max-width: 768px) {
    .search-header h1 {
      font-size: 2rem;
    }
    
    .search-input-group {
      flex-direction: column;
    }
    
    .tracks-grid,
    .users-grid,
    .playlists-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
