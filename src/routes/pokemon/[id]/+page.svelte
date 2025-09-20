<script>
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { Heart, Zap, Shield, Swords, ArrowLeft } from 'lucide-svelte';
  import TypeBadge from '$lib/components/TypeBadge.svelte';
  
  const API_BASE = 'https://api.ouismaisbon.com/api/v1';
  
  let pokemon = null;
  let loading = true;
  let error = '';
  
  $: pokemonId = $page.params.id;
  $: spriteUrl = pokemon?.sprite || `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

  async function fetchPokemon() {
    try {
      loading = true;
      error = '';
      console.log('Fetching Pokemon ID:', pokemonId);
      
      const response = await fetch(`${API_BASE}/pokemon/${pokemonId}`);
      const data = await response.json();
      
      console.log('API Response:', data);
      
      if (data.success) {
        pokemon = data.data;
      } else {
        error = data.message || 'Pokémon not found';
      }
    } catch (err) {
      console.error('Fetch error:', err);
      error = 'Error connecting to API: ' + err.message;
    } finally {
      loading = false;
    }
  }

  onMount(() => {
    if (pokemonId) {
      fetchPokemon();
    }
  });
</script>

<svelte:head>
  <title>{pokemon?.name || 'Loading...'} - PokéExplorer</title>
</svelte:head>

<!-- Back Button -->
<div class="mb-4">
  <a href="/" class="btn btn-outline gap-2">
    <ArrowLeft size={16} />
    Back to Pokédex
  </a>
</div>

{#if loading}
  <div class="flex justify-center items-center py-16">
    <div class="loading loading-spinner loading-lg text-primary"></div>
    <span class="ml-4 text-lg">Loading Pokémon...</span>
  </div>
{/if}

{#if error}
  <div class="alert alert-error mb-8">
    <span>Error: {error}</span>
    <div class="flex gap-2">
      <button class="btn btn-sm btn-outline" on:click={fetchPokemon}>Retry</button>
      <a href="/" class="btn btn-sm btn-outline">Go Back</a>
    </div>
  </div>
{/if}

{#if pokemon && !loading}
  <div class="card lg:card-side bg-base-100 shadow-xl">
    <figure class="lg:w-1/3 bg-gradient-to-br from-blue-50 to-indigo-100 p-8 flex flex-col items-center justify-center">
      <img 
        src={spriteUrl} 
        alt={pokemon.name} 
        class="w-48 h-48 object-contain mb-4"
        on:error={(e) => {
          e.target.src = `https://via.placeholder.com/192x192/E5E7EB/6B7280?text=${pokemon.name.charAt(0)}`;
        }}
      />
      <div class="text-center">
        <div class="badge badge-primary text-lg font-bold px-4 py-2">
          #{pokemon.id.toString().padStart(3, '0')}
        </div>
      </div>
    </figure>
    
    <div class="card-body lg:w-2/3">
      <div class="flex justify-between items-start mb-4">
        <div>
          <h1 class="card-title text-4xl font-bold mb-2">
            {pokemon.name}
          </h1>
          <p class="text-xl text-gray-600 mb-4">{pokemon.species}</p>
        </div>
        <div class="text-right">
          <div class="badge badge-outline badge-lg">Generation {pokemon.generation}</div>
        </div>
      </div>

      <!-- Types -->
      <div class="flex gap-2 mb-6">
        {#each pokemon.types as type}
          <TypeBadge {type} size="lg" />
        {/each}
      </div>

      <!-- Description -->
      <div class="mb-6">
        <h3 class="text-xl font-semibold mb-3">Description</h3>
        <p class="text-gray-700 leading-relaxed">{pokemon.description}</p>
      </div>

      <!-- Base Stats -->
      {#if pokemon.baseStats}
        <div class="mb-6">
          <h3 class="text-xl font-semibold mb-4">Base Stats</h3>
          <div class="grid gap-3">
            <div class="flex items-center gap-4">
              <Heart size={20} class="text-red-500" />
              <span class="w-24 font-medium">HP</span>
              <div class="flex-1 bg-gray-200 rounded-full h-6">
                <div class="bg-red-500 h-6 rounded-full flex items-center justify-end pr-2" style="width: {Math.min((pokemon.baseStats.hp / 200) * 100, 100)}%">
                  <span class="text-white text-sm font-bold">{pokemon.baseStats.hp}</span>
                </div>
              </div>
            </div>
            
            <div class="flex items-center gap-4">
              <Swords size={20} class="text-orange-500" />
              <span class="w-24 font-medium">Attack</span>
              <div class="flex-1 bg-gray-200 rounded-full h-6">
                <div class="bg-orange-500 h-6 rounded-full flex items-center justify-end pr-2" style="width: {Math.min((pokemon.baseStats.attack / 200) * 100, 100)}%">
                  <span class="text-white text-sm font-bold">{pokemon.baseStats.attack}</span>
                </div>
              </div>
            </div>
            
            <div class="flex items-center gap-4">
              <Shield size={20} class="text-blue-500" />
              <span class="w-24 font-medium">Defense</span>
              <div class="flex-1 bg-gray-200 rounded-full h-6">
                <div class="bg-blue-500 h-6 rounded-full flex items-center justify-end pr-2" style="width: {Math.min((pokemon.baseStats.defense / 200) * 100, 100)}%">
                  <span class="text-white text-sm font-bold">{pokemon.baseStats.defense}</span>
                </div>
              </div>
            </div>
            
            <div class="flex items-center gap-4">
              <Zap size={20} class="text-yellow-500" />
              <span class="w-24 font-medium">Speed</span>
              <div class="flex-1 bg-gray-200 rounded-full h-6">
                <div class="bg-yellow-500 h-6 rounded-full flex items-center justify-end pr-2" style="width: {Math.min((pokemon.baseStats.speed / 200) * 100, 100)}%">
                  <span class="text-white text-sm font-bold">{pokemon.baseStats.speed}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      {/if}

      <!-- Additional Info -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Abilities -->
        {#if pokemon.abilities && pokemon.abilities.length > 0}
          <div>
            <h3 class="text-lg font-semibold mb-2">Abilities</h3>
            <div class="flex flex-wrap gap-2">
              {#each pokemon.abilities as ability}
                <div class="badge badge-outline badge-lg">{ability}</div>
              {/each}
            </div>
          </div>
        {/if}

        <!-- Physical Info -->
        <div>
          <h3 class="text-lg font-semibold mb-2">Physical Info</h3>
          <div class="space-y-2">
            <p><span class="font-medium">Height:</span> {pokemon.height}m</p>
            <p><span class="font-medium">Weight:</span> {pokemon.weight}kg</p>
            <p><span class="font-medium">Habitat:</span> {pokemon.habitat}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
{/if}

<!-- Debug Info (remove this after testing) -->
{#if !loading && !pokemon && !error}
  <div class="alert alert-info">
    <span>Debug: Pokemon ID = {pokemonId}, Loading = {loading}, Error = {error}</span>
  </div>
{/if}
