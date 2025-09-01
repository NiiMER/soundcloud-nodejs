<script>
  import { Router, Link, Route } from 'svelte-routing';
  import Home from './pages/Home.svelte';
  import UserUploads from './pages/UserUploads.svelte';
  import AlbumTracks from './pages/AlbumTracks.svelte';
  import Search from './pages/Search.svelte';
  
  export let url;
</script>

<main>
  <Router {url}>
    <nav class="navbar">
      <div class="nav-container">
        <Link to="/" class="nav-brand">
          🎵 SoundCloud Explorer
        </Link>
        <div class="nav-links">
          <Link to="/" class="nav-link">Home</Link>
          <Link to="/search" class="nav-link">Search</Link>
        </div>
      </div>
    </nav>

    <div class="container">
      <Route path="/" component={Home} />
      <Route path="/user/:username/uploads" component={UserUploads} />
      <Route path="/album/:albumId" component={AlbumTracks} />
      <Route path="/search" component={Search} />
    </div>
  </Router>
</main>

<style>
  :global(*) {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :global(body) {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    color: #333;
  }

  .navbar {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    position: sticky;
    top: 0;
    z-index: 1000;
  }

  .nav-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .nav-brand {
    font-size: 1.5rem;
    font-weight: bold;
    text-decoration: none;
    color: #667eea;
    transition: color 0.3s ease;
  }

  .nav-brand:hover {
    color: #764ba2;
  }

  .nav-links {
    display: flex;
    gap: 2rem;
  }

  .nav-link {
    text-decoration: none;
    color: #666;
    font-weight: 500;
    transition: color 0.3s ease;
    padding: 0.5rem 1rem;
    border-radius: 8px;
  }

  .nav-link:hover {
    color: #667eea;
    background: rgba(102, 126, 234, 0.1);
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
  }

  @media (max-width: 768px) {
    .nav-container {
      padding: 1rem;
      flex-direction: column;
      gap: 1rem;
    }
    
    .nav-links {
      gap: 1rem;
    }
    
    .container {
      padding: 1rem;
    }
  }
</style>
