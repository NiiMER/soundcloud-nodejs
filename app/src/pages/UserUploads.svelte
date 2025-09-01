<script>
  import { onMount } from 'svelte';
  import { Link, useParams } from 'svelte-routing';
  import axios from 'axios';
  
  let params = useParams();
  let username = params.username;
  let uploads = [];
  let loading = true;
  let error = null;
  let userProfile = null;
  
  const API_BASE = 'http://localhost:3001/api';
  
  onMount(async () => {
    try {
      await loadUserData();
    } catch (err) {
      console.error('Error loading user data:', err);
    }
  });
  
  async function loadUserData() {
    try {
      loading = true;
      error = null;
      
      // Load user profile
      const profileResponse = await axios.get(`${API_BASE}/soundcloud/user/${username}`);
      userProfile = profileResponse.data.data;
      
      // Load user uploads
      const uploadsResponse = await axios.get(`${API_BASE}/soundcloud/user/${username}/uploads`);
      uploads = uploadsResponse.data.data;
      
    } catch (err) {
      error = err.response?.data?.error?.message || err.message || 'Failed to load user data';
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

<div class="user-uploads">
  {#if loading}
    <div class="loading">
      <div class="spinner"></div>
      <p>Loading {username}'s uploads...</p>
    </div>
  {:else if error}
    <div class="error">
      <h2>❌ Error</h2>
      <p>{error}</p>
      <button class="btn btn-primary" on:click={loadUserData}>Try Again</button>
    </div>
  {:else}
    {#if userProfile}
      <div class="user-header">
        <div class="user-info">
          <h1>{userProfile.username}</h1>
          {#if userProfile.full_name}
            <p class="full-name">{userProfile.full_name}</p>
          {/if}
          {#if userProfile.description}
            <p class="bio">{userProfile.description}</p>
          {/if}
          <div class="user-stats">
            <span class="stat">
              <strong>{userProfile.track_count || 0}</strong> tracks
            </span>
            <span class="stat">
              <strong>{userProfile.followers_count || 0}</strong> followers
            </span>
            <span class="stat">
              <strong>{userProfile.followings_count || 0}</strong> following
            </span>
          </div>
        </div>
        {#if userProfile.avatar_url}
          <img src={userProfile.avatar_url} alt="{userProfile.username}" class="avatar" />
        {/if}
      </div>
    {/if}
    
    <div class="uploads-section">
      <h2>Latest Uploads</h2>
      {#if uploads.length === 0}
        <div class="no-uploads">
          <p>No uploads found for this user.</p>
        </div>
      {:else}
        <div class="tracks-grid">
          {#each uploads as track}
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
                <p class="track-duration">{formatDuration(track.duration)}</p>
                <p class="track-date">{formatDate(track.created_at)}</p>
                
                {#if track.genre}
                  <span class="track-genre">{track.genre}</span>
                {/if}
              </div>
              
              <div class="track-actions">
                <a href={track.permalink_url} target="_blank" rel="noopener noreferrer" class="btn btn-play">
                  ▶️ Play on SoundCloud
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
  .user-uploads {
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
  
  .user-header {
    display: flex;
    align-items: center;
    gap: 2rem;
    margin-bottom: 3rem;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    padding: 2rem;
  }
  
  .user-info {
    flex: 1;
  }
  
  .user-info h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }
  
  .full-name {
    font-size: 1.2rem;
    opacity: 0.8;
    margin-bottom: 1rem;
  }
  
  .bio {
    margin-bottom: 1.5rem;
    line-height: 1.6;
    opacity: 0.9;
  }
  
  .user-stats {
    display: flex;
    gap: 2rem;
  }
  
  .stat {
    background: rgba(255, 255, 255, 0.1);
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
  }
  
  .avatar {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    object-fit: cover;
  }
  
  .uploads-section {
    margin-bottom: 3rem;
  }
  
  .uploads-section h2 {
    font-size: 2rem;
    margin-bottom: 2rem;
    text-align: center;
  }
  
  .no-uploads {
    text-align: center;
    padding: 4rem 0;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 20px;
  }
  
  .tracks-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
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
  
  .track-info {
    margin-bottom: 1.5rem;
  }
  
  .track-title {
    font-size: 1.3rem;
    margin-bottom: 0.5rem;
    color: white;
  }
  
  .track-duration,
  .track-date {
    opacity: 0.8;
    margin-bottom: 0.3rem;
    font-size: 0.9rem;
  }
  
  .track-genre {
    display: inline-block;
    background: rgba(102, 126, 234, 0.3);
    padding: 0.3rem 0.8rem;
    border-radius: 15px;
    font-size: 0.8rem;
    margin-top: 0.5rem;
  }
  
  .track-actions {
    text-align: center;
  }
  
  .btn {
    display: inline-block;
    padding: 0.8rem 1.5rem;
    text-decoration: none;
    border-radius: 25px;
    font-weight: 600;
    transition: all 0.3s ease;
    border: none;
    cursor: pointer;
    font-size: 0.9rem;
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
    width: 100%;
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
    .user-header {
      flex-direction: column;
      text-align: center;
    }
    
    .user-info h1 {
      font-size: 2rem;
    }
    
    .user-stats {
      justify-content: center;
    }
    
    .tracks-grid {
      grid-template-columns: 1fr;
    }
  }
</style>

