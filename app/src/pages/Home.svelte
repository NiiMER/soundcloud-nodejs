<script>
  import { Link } from 'svelte-routing';
</script>

<div class="home">
  <div class="hero">
    <h1>🎵 Welcome to SoundCloud Explorer</h1>
    <p class="subtitle">Discover the latest uploads from your favorite artists and explore amazing albums</p>
    
    <div class="cta-buttons">
      <Link to="/search" class="btn btn-primary">
        🔍 Search Artists & Albums
      </Link>
    </div>
  </div>

  <div class="features">
    <div class="feature-card">
      <div class="feature-icon">👤</div>
      <h3>User Uploads</h3>
      <p>Browse the latest tracks from any SoundCloud user</p>
      <Link to="/search" class="feature-link">Start Exploring →</Link>
    </div>
    
    <div class="feature-card">
      <div class="feature-icon">💿</div>
      <h3>Album Tracks</h3>
      <p>Listen to complete albums and playlists</p>
      <Link to="/search" class="feature-link">Discover Albums →</Link>
    </div>
    
    <div class="feature-card">
      <div class="feature-icon">🎧</div>
      <h3>Stream Music</h3>
      <p>Stream tracks directly from SoundCloud</p>
      <Link to="/search" class="feature-link">Start Listening →</Link>
    </div>
  </div>

  <div class="how-to">
    <h2>How to Use</h2>
    <div class="steps">
      <div class="step">
        <div class="step-number">1</div>
        <p>Search for an artist or album using the search bar</p>
      </div>
      <div class="step">
        <div class="step-number">2</div>
        <p>Browse through the latest uploads or album tracks</p>
      </div>
      <div class="step">
        <div class="step-number">3</div>
        <p>Click on any track to play it on SoundCloud</p>
      </div>
    </div>
  </div>
</div>

<style>
  .home {
    text-align: center;
    color: white;
  }

  .hero {
    margin-bottom: 4rem;
  }

  .hero h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
    background: linear-gradient(45deg, #fff, #f0f0f0);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .subtitle {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    opacity: 0.9;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
  }

  .cta-buttons {
    margin-bottom: 2rem;
  }

  .btn {
    display: inline-block;
    padding: 1rem 2rem;
    text-decoration: none;
    border-radius: 50px;
    font-weight: 600;
    transition: all 0.3s ease;
    font-size: 1.1rem;
  }

  .btn-primary {
    background: linear-gradient(45deg, #667eea, #764ba2);
    color: white;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  }

  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
  }

  .features {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    margin-bottom: 4rem;
  }

  .feature-card {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 20px;
    padding: 2rem;
    transition: transform 0.3s ease;
  }

  .feature-card:hover {
    transform: translateY(-5px);
  }

  .feature-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
  }

  .feature-card h3 {
    margin-bottom: 1rem;
    color: white;
  }

  .feature-card p {
    margin-bottom: 1.5rem;
    opacity: 0.9;
    line-height: 1.6;
  }

  .feature-link {
    color: #667eea;
    text-decoration: none;
    font-weight: 600;
    transition: color 0.3s ease;
  }

  .feature-link:hover {
    color: #764ba2;
  }

  .how-to {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    padding: 2rem;
    max-width: 800px;
    margin: 0 auto;
  }

  .how-to h2 {
    margin-bottom: 2rem;
    color: white;
  }

  .steps {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 2rem;
  }

  .step {
    text-align: center;
  }

  .step-number {
    width: 40px;
    height: 40px;
    background: linear-gradient(45deg, #667eea, #764ba2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    font-weight: bold;
    color: white;
  }

  .step p {
    opacity: 0.9;
    line-height: 1.5;
  }

  @media (max-width: 768px) {
    .hero h1 {
      font-size: 2rem;
    }
    
    .subtitle {
      font-size: 1rem;
    }
    
    .features {
      grid-template-columns: 1fr;
    }
    
    .steps {
      grid-template-columns: 1fr;
    }
  }
</style>

