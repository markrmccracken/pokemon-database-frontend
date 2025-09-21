<script>
  import { onMount } from 'svelte';
  import { Search, Filter, X, ChevronLeft, ChevronRight } from 'lucide-svelte';
  import PokemonCard from '$lib/components/PokemonCard.svelte';

  const API_BASE = 'https://api.ouismaisbon.com/api/v1';

  let pokemon = [];
  let allPokemon = []; // Store all pokemon to extract types
  let loading = true;
  let error = '';
  let searchTerm = '';
  let selectedType = '';
  let selectedGeneration = '';
  let availableTypes = [];
  let totalItems = 0;

  // Pagination state
  let currentPage = 1;
  let totalPages = 1;
  let itemsPerPage = 16;
  let hasNextPage = false;
  let hasPreviousPage = false;

  // Get types from Pokemon data instead of separate endpoint
  async function fetchAllPokemonAndTypes() {
    try {
      const response = await fetch(`${API_BASE}/pokemon?limit=100`); // Get more to extract all types
      const data = await response.json();
      
      if (data.success) {
        allPokemon = data.data;
        
        // Extract unique types from all Pokemon
        const typesSet = new Set();
        allPokemon.forEach(p => {
          if (p.types) {
            p.types.forEach(type => typesSet.add(type));
          }
        });
        availableTypes = Array.from(typesSet).sort();
      }
    } catch (err) {
      console.error('Failed to fetch Pokemon for types:', err);
      // Fallback to common types
      availableTypes = ['Fire', 'Water', 'Electric', 'Grass', 'Normal', 'Flying', 'Bug', 'Poison', 'Ground', 'Psychic'];
    }
  }

  async function fetchPokemon() {
    try {
      loading = true;
      error = '';

      const params = new URLSearchParams({
        limit: itemsPerPage.toString(),
        page: currentPage.toString()
      });

      // Add filters to API call
      if (selectedType) params.append('type', selectedType);
      if (selectedGeneration) params.append('generation', selectedGeneration);
      if (searchTerm.trim()) {
        // Use search endpoint for text search
        const searchResponse = await fetch(`${API_BASE}/search?q=${encodeURIComponent(searchTerm.trim())}`);
        const searchData = await searchResponse.json();

        if (searchData.success) {
          pokemon = searchData.data;
          totalItems = searchData.data.length;
          // For search results, disable pagination
          totalPages = 1;
          currentPage = 1;
          hasNextPage = false;
          hasPreviousPage = false;
        } else {
          error = searchData.message || 'No Pokémon found';
          pokemon = [];
          totalItems = 0;
          totalPages = 1;
          hasNextPage = false;
          hasPreviousPage = false;
        }
        return;
      }

      const response = await fetch(`${API_BASE}/pokemon?${params}`);
      const data = await response.json();

      if (data.success) {
        pokemon = data.data;

        // Update pagination state from API response
        if (data.pagination) {
          totalItems = data.pagination.totalItems;
          totalPages = data.pagination.totalPages;
          currentPage = data.pagination.currentPage;
          hasNextPage = data.pagination.hasNextPage;
          hasPreviousPage = data.pagination.hasPreviousPage;
          itemsPerPage = data.pagination.itemsPerPage;
        } else {
          totalItems = data.data.length;
          totalPages = 1;
          currentPage = 1;
          hasNextPage = false;
          hasPreviousPage = false;
        }
      } else {
        error = data.message || 'Failed to fetch Pokémon';
        pokemon = [];
        totalItems = 0;
        totalPages = 1;
        hasNextPage = false;
        hasPreviousPage = false;
      }
    } catch (err) {
      error = 'Error connecting to API: ' + err.message;
      pokemon = [];
      totalItems = 0;
      totalPages = 1;
      hasNextPage = false;
      hasPreviousPage = false;
    } finally {
      loading = false;
    }
  }

  // Search handlers
  function handleSearch() {
    currentPage = 1; // Reset to first page on new search
    fetchPokemon();
  }

  function handleTypeFilter(event) {
    selectedType = event.target.value;
    currentPage = 1; // Reset to first page on filter change
    fetchPokemon();
  }

  function handleGenerationFilter(event) {
    selectedGeneration = event.target.value;
    currentPage = 1; // Reset to first page on filter change
    fetchPokemon();
  }

  function clearFilters() {
    searchTerm = '';
    selectedType = '';
    selectedGeneration = '';
    currentPage = 1; // Reset to first page
    fetchPokemon();
  }

  function clearSearchTerm() {
    searchTerm = '';
    currentPage = 1; // Reset to first page
    fetchPokemon();
  }

  function clearTypeFilter() {
    selectedType = '';
    currentPage = 1; // Reset to first page
    fetchPokemon();
  }

  function clearGenerationFilter() {
    selectedGeneration = '';
    currentPage = 1; // Reset to first page
    fetchPokemon();
  }

  // Pagination handlers
  function goToPage(page) {
    if (page >= 1 && page <= totalPages) {
      currentPage = page;
      fetchPokemon();
    }
  }

  function nextPage() {
    if (hasNextPage) {
      currentPage++;
      fetchPokemon();
    }
  }

  function previousPage() {
    if (hasPreviousPage) {
      currentPage--;
      fetchPokemon();
    }
  }

  function goToFirstPage() {
    currentPage = 1;
    fetchPokemon();
  }

  function goToLastPage() {
    currentPage = totalPages;
    fetchPokemon();
  }

  // Load data on component mount
  onMount(async () => {
    await fetchAllPokemonAndTypes(); // Get types first
    await fetchPokemon(); // Then get filtered Pokemon
  });

  // Reactive statement to show active filters
  $: hasActiveFilters = searchTerm || selectedType || selectedGeneration;
</script>

<svelte:head>
  <title>PokéExplorer - Your Complete Pokédex</title>
</svelte:head>

<!-- Hero Section -->
<div class="hero bg-gradient-to-r from-primary to-secondary text-primary-content rounded-2xl mb-8 p-8 shadow-xl">
  <div class="hero-content text-center">
    <div>
      <h1 class="text-5xl font-bold mb-4 drop-shadow-lg">🔴 PokéExplorer</h1>
      <p class="text-xl mb-4 opacity-90">Discover and explore Pokémon from your database!</p>
      <div class="stats stats-horizontal bg-base-100 bg-opacity-20 text-primary-content shadow-lg">
        <div class="stat">
          <div class="stat-title text-primary-content opacity-75">Total Found</div>
          <div class="stat-value text-primary-content">{totalItems}</div>
        </div>
        <div class="stat">
          <div class="stat-title text-primary-content opacity-75">Available Types</div>
          <div class="stat-value text-primary-content">{availableTypes.length}</div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Search Section -->
<div class="card bg-white shadow-xl mb-8">
  <div class="card-body">
    <h2 class="card-title flex items-center gap-2 mb-4">
      <Filter size={20} />
      Search & Filter Pokémon
    </h2>
    
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <!-- Search Input -->
      <div class="form-control">
        <label class="label">
          <span class="label-text">Search Pokémon</span>
        </label>
        <div class="input-group">
          <input 
            type="text" 
            placeholder="Enter name..." 
            class="input input-bordered flex-grow"
            bind:value={searchTerm}
            on:keydown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button class="btn btn-primary" on:click={handleSearch}>
            <Search size={16} />
          </button>
        </div>
      </div>

      <!-- Type Filter -->
      <div class="form-control">
        <label class="label">
          <span class="label-text">Filter by Type</span>
        </label>
        <select class="select select-bordered" bind:value={selectedType} on:change={handleTypeFilter}>
          <option value="">All Types</option>
          {#each availableTypes as type}
            <option value={type}>{type}</option>
          {/each}
        </select>
      </div>

      <!-- Generation Filter -->
      <div class="form-control">
        <label class="label">
          <span class="label-text">Generation</span>
        </label>
        <select class="select select-bordered" bind:value={selectedGeneration} on:change={handleGenerationFilter}>
          <option value="">All Generations</option>
          <option value="1">Generation 1</option>
          <option value="2">Generation 2</option>
          <option value="3">Generation 3</option>
          <option value="4">Generation 4</option>
          <option value="5">Generation 5</option>
        </select>
      </div>

      <!-- Clear Filters -->
      <div class="form-control">
        <label class="label">
          <span class="label-text">&nbsp;</span>
        </label>
        <button class="btn btn-outline" on:click={clearFilters} class:btn-disabled={!hasActiveFilters}>
          Clear All Filters
        </button>
      </div>
    </div>

    <!-- Active Filters Display -->
    {#if hasActiveFilters}
      <div class="flex flex-wrap gap-2 mt-4">
        <span class="text-sm font-semibold">Active filters:</span>
        {#if searchTerm}
          <div class="badge badge-primary gap-2">
            Search: "{searchTerm}"
            <button class="btn btn-xs btn-circle btn-ghost" on:click={clearSearchTerm}>
              <X size={12} />
            </button>
          </div>
        {/if}
        {#if selectedType}
          <div class="badge badge-secondary gap-2">
            Type: {selectedType}
            <button class="btn btn-xs btn-circle btn-ghost" on:click={clearTypeFilter}>
              <X size={12} />
            </button>
          </div>
        {/if}
        {#if selectedGeneration}
          <div class="badge badge-accent gap-2">
            Gen {selectedGeneration}
            <button class="btn btn-xs btn-circle btn-ghost" on:click={clearGenerationFilter}>
              <X size={12} />
            </button>
          </div>
        {/if}
      </div>
    {/if}
  </div>
</div>

<!-- Loading State -->
{#if loading}
  <div class="flex justify-center items-center py-16">
    <div class="loading loading-spinner loading-lg text-primary"></div>
    <span class="ml-4 text-lg">Loading Pokémon...</span>
  </div>
{/if}

<!-- Error State -->
{#if error}
  <div class="alert alert-error mb-8">
    <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <span>Error: {error}</span>
    <button class="btn btn-sm btn-outline" on:click={() => fetchPokemon()}>
      Retry
    </button>
  </div>
{/if}

<!-- Pokémon Grid -->
{#if !loading && pokemon.length > 0}
  <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
    {#each pokemon as poke}
      <PokemonCard {poke} />
    {/each}
  </div>

  <!-- Pagination -->
  {#if totalPages > 1 && !searchTerm.trim()}
    <div class="flex flex-col items-center gap-4 mt-8">
      <!-- Pagination Info -->
      <div class="text-sm text-gray-600">
        Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} Pokémon
      </div>

      <!-- Pagination Controls -->
      <div class="join">
        <!-- First Page -->
        <button
          class="join-item btn btn-sm"
          class:btn-disabled={!hasPreviousPage}
          on:click={goToFirstPage}
          disabled={!hasPreviousPage}
        >
          «
        </button>

        <!-- Previous Page -->
        <button
          class="join-item btn btn-sm"
          class:btn-disabled={!hasPreviousPage}
          on:click={previousPage}
          disabled={!hasPreviousPage}
        >
          <ChevronLeft size={16} />
        </button>

        <!-- Page Numbers -->
        {#each Array(Math.min(5, totalPages)).fill(0) as _, index}
          {@const startPage = Math.max(1, Math.min(currentPage - 2, totalPages - 4))}
          {@const pageNum = startPage + index}
          {#if pageNum <= totalPages}
            <button
              class="join-item btn btn-sm"
              class:btn-active={pageNum === currentPage}
              on:click={() => goToPage(pageNum)}
            >
              {pageNum}
            </button>
          {/if}
        {/each}

        <!-- Next Page -->
        <button
          class="join-item btn btn-sm"
          class:btn-disabled={!hasNextPage}
          on:click={nextPage}
          disabled={!hasNextPage}
        >
          <ChevronRight size={16} />
        </button>

        <!-- Last Page -->
        <button
          class="join-item btn btn-sm"
          class:btn-disabled={!hasNextPage}
          on:click={goToLastPage}
          disabled={!hasNextPage}
        >
          »
        </button>
      </div>

      <!-- Page Jump Input -->
      <div class="flex items-center gap-2">
        <span class="text-sm">Go to page:</span>
        <input
          type="number"
          min="1"
          max={totalPages}
          class="input input-bordered input-sm w-20"
          placeholder={currentPage.toString()}
          on:keydown={(e) => {
            if (e.key === 'Enter') {
              const page = parseInt(e.target.value);
              if (page && page >= 1 && page <= totalPages) {
                goToPage(page);
                e.target.value = '';
              }
            }
          }}
        />
        <span class="text-sm text-gray-500">of {totalPages}</span>
      </div>
    </div>
  {/if}
{:else if !loading && pokemon.length === 0 && !error}
  <!-- Empty State -->
  <div class="text-center py-16">
    <div class="text-6xl mb-4">🔍</div>
    <h3 class="text-2xl font-bold mb-2">No Pokémon Found</h3>
    <p class="text-gray-600 mb-4">
      {#if hasActiveFilters}
        Try adjusting your search filters
      {:else}
        No Pokémon available in the database
      {/if}
    </p>
    {#if hasActiveFilters}
      <button class="btn btn-primary" on:click={clearFilters}>
        Clear All Filters
      </button>
    {/if}
  </div>
{/if}
