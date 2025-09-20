<script>
  import '../app.css';
  import { onMount } from 'svelte';
  import { Sun, Moon } from 'lucide-svelte';
  
  let darkMode = false;

  // Load saved theme preference
  onMount(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      darkMode = savedTheme === 'dark';
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      // Check system preference
      darkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'pokemon');
    }
  });

  // Toggle dark mode
  function toggleDarkMode() {
    darkMode = !darkMode;
    const theme = darkMode ? 'dark' : 'pokemon';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }
</script>

<div class="min-h-screen transition-colors duration-300">
  <!-- Navigation -->
  <div class="navbar bg-base-100 shadow-lg border-b border-base-300">
    <div class="navbar-start">
      <a href="/" class="btn btn-ghost text-xl font-bold text-primary hover:scale-105 transition-transform">
        🔴 PokéExplorer
      </a>
    </div>
    
    <div class="navbar-center hidden lg:flex">
      <ul class="menu menu-horizontal px-1">
        <li>
          <a href="/" class="hover:bg-primary hover:text-primary-content transition-colors">
            🏠 Home
          </a>
        </li>
        <li>
          <a href="/search" class="hover:bg-primary hover:text-primary-content transition-colors">
            🔍 Advanced Search
          </a>
        </li>
        <li>
          <a href="/types" class="hover:bg-primary hover:text-primary-content transition-colors">
            ⚡ Types
          </a>
        </li>
      </ul>
    </div>
    
    <div class="navbar-end">
      <!-- Dark Mode Toggle -->
      <div class="tooltip tooltip-left" data-tip={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
        <button 
          class="btn btn-circle btn-ghost hover:bg-base-200 transition-all duration-300" 
          on:click={toggleDarkMode}
          aria-label="Toggle dark mode"
        >
          {#if darkMode}
            <Sun size={20} class="text-yellow-500" />
          {:else}
            <Moon size={20} class="text-slate-600" />
          {/if}
        </button>
      </div>

      <!-- Mobile Menu -->
      <div class="dropdown dropdown-end lg:hidden">
        <div tabindex="0" role="button" class="btn btn-ghost">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16"></path>
          </svg>
        </div>
        <ul tabindex="0" class="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-lg bg-base-100 rounded-box w-52 border border-base-300">
          <li><a href="/" class="flex items-center gap-2">🏠 Home</a></li>
          <li><a href="/search" class="flex items-center gap-2">🔍 Advanced Search</a></li>
          <li><a href="/types" class="flex items-center gap-2">⚡ Types</a></li>
          <li class="border-t border-base-300 mt-2 pt-2">
            <button on:click={toggleDarkMode} class="flex items-center gap-2">
              {#if darkMode}
                <Sun size={16} />
                Light Mode
              {:else}
                <Moon size={16} />
                Dark Mode
              {/if}
            </button>
          </li>
        </ul>
      </div>
    </div>
  </div>

  <!-- Main content -->
  <main class="container mx-auto px-4 py-8">
    <slot />
  </main>

  <!-- Footer -->
  <footer class="footer footer-center p-10 bg-base-200 text-base-content border-t border-base-300 mt-16">
    <aside>
      <div class="text-4xl mb-2">🔴</div>
      <p class="font-bold text-lg">
        PokéExplorer
      </p>
      <p class="text-sm opacity-75">
        Powered by your custom Pokémon API
      </p>
      <p class="text-xs opacity-50">
        Built with SvelteKit • DaisyUI • Tailwind CSS
      </p>
    </aside>
  </footer>
</div>
