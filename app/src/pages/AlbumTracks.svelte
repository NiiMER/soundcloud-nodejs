<script>
  import { onMount } from 'svelte';
  import { Link, useParams } from 'svelte-routing';
  import axios from 'axios';
  
  let params = useParams();
  let albumId = params.albumId;
  let tracks = [];
  let loading = true;
  let error = null;
  let albumInfo = null;
  
  const API_BASE = 'http://localhost:3001/api';
  
  onMount(async () => {
    try {
      await loadAlbumData();
    } catch (err) {
      console.error('Error loading album data:', err);
    }
  });
  
  async function loadAlbumData() {
    try {
      loading = true;
      error = null;
      
      // Load album info
      const albumResponse = await axios.get(`${API_BASE}/soundcloud/album/${albumId}`);
      albumInfo = albumResponse.data.data;
      
      // Load album tracks
      const tracksResponse = await axios.get(`${API_BASE}/soundcloud/album/${albumId}`);
      tracks = tracksResponse.data.data;
      
    } catch (err) {
      error = err.response?.data?.error?.message || err.message || 'Failed to load album data';
    } finally {
      loading = false;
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

<div class="album-tracks">
  {#if loading}
    <div class="loading">
      <div class="spinner"></div>
      <p>Loading album tracks...</p>
    </div>
  {:else if error}
    <div class="error">
      <h2>❌ Error</h2>
      <p>{error}</p>
      <button class="btn btn-primary" on:click={loadAlbumData}>Try Again</button>
    </div>
  {:else}
    {#if albumInfo}
      <div class="album-header">
        <div class="album-info">
          <h1>{albumInfo.title || 'Album'}</h1>
          {#if albumInfo.description}
            <p class="description">{albumInfo.description}</p>
          {/if}
          <div class="album-stats">
            <span class="stat">
              <strong>{tracks.length}</strong> tracks
            </span>
            {#if albumInfo.duration}
              <span class="stat">
                <strong>{formatDuration(albumInfo.duration)}</strong> total
              </span>
            {/if}
            {#if albumInfo.created_at}
              <span class="stat">
                Created {formatDate(albumInfo.created_at)}
              </span>
            {/if}
          </div>
        </div>
        {#if albumInfo.artwork_url}
          <img src={albumInfo.artwork_url} alt="Album Artwork" class="album-artwork" />
        {:else}
          <div class="album-artwork-placeholder">
            <span>💿</span>
          </div>
        {/if}
      </div>
    {/if}
    
    <div class="tracks-section">
      <h2>Album Tracks</h2>
      {#if tracks.length === 0}
        <div class="no-tracks">
          <p>No tracks found in this album.</p>
        </div>
      {:else}
        <div class="tracks-list">
          {#each tracks as track, index}
            <div class="track-item">
              <div class="track-number">{index + 1}</div>
              <div class="track-details">
                {#if track.artwork_url}
                  <img src={track.artwork_url} alt="{track.title}" class="track-artwork-small" />
                {:else}
                  <div class="track-artwork-small-placeholder">
                    <span>🎵</span>
                  </div>
                {/if}
                <div class="track-info">
                  <h3 class="track-title">{track.title}</h3>
                  {#if track.user && track.user.username}
                    <p class="track-artist">by {track.user.username}</p>
                  {/if}
                  {#if track.genre}
                    <span class="track-genre">{track.genre}</span>
                  {/if}
                </div>
              </div>
              <div class="track-meta">
                <span class="track-duration">{formatDuration(track.duration)}</span>
                <a href={track.permalink_url} target="_blank" rel="noopener noreferrer" class="btn btn-play">
                  ▶️ Play
                </a>
              </div>
            </div>
          {/each}
        </div>
      {/if}
    </div>
  {/if}
  
  <div class="back-link">
    <Link to="/" class="btn btn-secondary">← Back to Home</Link>
  </div>
</div>

<style>
  .album-tracks {
    color: white;
  }
  
  .loading {
    text-align: center;
    padding: 4rem 0;
  }
  
  .spinner {
    width: 50px;
    height: 50px;
    border: 4px solid rgba(255, 255, 255, 0.3);
    border-top: 4px solid white;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto 1rem;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  .error {
    text-align: center;
    padding: 4rem 0;
    background: rgba(255, 0, 0, 0.1);
    border-radius: 20px;
    margin: 2rem 0;
  }
  
  .error h2 {
    margin-bottom: 1rem;
  }
  
  .error p {
    margin-bottom: 2rem;
    opacity: 0.9;
  }
  
  .album-header {
    display: flex;
    align-items: center;
    gap: 2rem;
    margin-bottom: 3rem;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    padding: 2rem;
  }
  
  .album-info {
    flex: 1;
  }
  
  .album-info h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }
  
  .description {
    margin-bottom: 1.5rem;
    line-height: 1.6;
    opacity: 0.9;
  }
  
  .album-stats {
    display: flex;
    gap: 2rem;
  }
  
  .stat {
    background: rgba(255, 255, 255, 0.1);
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
  }
  
  .album-artwork {
    width: 150px;
    height: 150px;
    border-radius: 20px;
    object-fit: cover;
  }
  
  .album-artwork-placeholder {
    width: 150px;
    height: 150px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 4rem;
  }
  
  .tracks-section {
    margin-bottom: 3rem;
  }
  
  .tracks-section h2 {
    font-size: 2rem;
    margin-bottom: 2rem;
    text-align: center;
  }
  
  .no-tracks {
    text-align: center;
    padding: 4rem 0;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 20px;
  }
  
  .tracks-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .track-item {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 15px;
    padding: 1.5rem;
    transition: transform 0.3s ease;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .track-item:hover {
    transform: translateX(5px);
  }
  
  .track-number {
    width: 40px;
    height: 40px;
    background: linear-gradient(45deg, #667eea, #764ba2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    color: white;
    font-size: 1.1rem;
  }
  
  .track-details {
    display: flex;
    align-items: center;
    gap: 1rem;
    flex: 1;
  }
  
  .track-artwork-small {
    width: 60px;
    height: 60px;
    border-radius: 10px;
    object-fit: cover;
  }
  
  .track-artwork-small-placeholder {
    width: 60px;
    height: 60px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
  }
  
  .track-info {
    flex: 1;
  }
  
  .track-title {
    font-size: 1.2rem;
    margin-bottom: 0.3rem;
    color: white;
  }
  
  .track-artist {
    opacity: 0.8;
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
  }
  
  .track-genre {
    display: inline-block;
    background: rgba(102, 126, 234, 0.3);
    padding: 0.2rem 0.6rem;
    border-radius: 12px;
    font-size: 0.8rem;
  }
  
  .track-meta {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
  }
  
  .track-duration {
    opacity: 0.8;
    font-size: 0.9rem;
  }
  
  .btn {
    display: inline-block;
    padding: 0.6rem 1.2rem;
    text-decoration: none;
    border-radius: 20px;
    font-weight: 600;
    transition: all 0.3s ease;
    border: none;
    cursor: pointer;
    font-size: 0.8rem;
  }
  
  .btn-primary {
    background: linear-gradient(45deg, #667eea, #764ba2);
    color: white;
  }
  
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  }
  
  .btn-play {
    background: linear-gradient(45deg, #667eea, #764ba2);
    color: white;
  }
  
  .btn-play:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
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
    .album-header {
      flex-direction: column;
      text-align: center;
    }
    
    .album-info h1 {
      font-size: 2rem;
    }
    
    .album-stats {
      justify-content: center;
    }
    
    .track-item {
      flex-direction: column;
      text-align: center;
      gap: 1rem;
    }
    
    .track-details {
      flex-direction: column;
      text-align: center;
    }
    
    .track-meta {
      flex-direction: row;
      gap: 1rem;
    }
  }
</style>
