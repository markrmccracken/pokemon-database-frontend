<script>
  import { Heart, Zap, Shield, Swords } from 'lucide-svelte';
  import TypeBadge from './TypeBadge.svelte';
  
  export let poke;
  
  $: pokemonId = poke.id.toString().padStart(3, '0');
  $: spriteUrl = poke.sprite || `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${poke.id}.png`;
</script>

<div class="card bg-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
  <figure class="relative bg-gradient-to-br from-blue-50 to-indigo-100 p-6 h-48">
    <div class="absolute top-2 right-2">
      <div class="badge badge-primary font-bold">#{pokemonId}</div>
    </div>
    <img 
      src={spriteUrl} 
      alt={poke.name}
      class="w-24 h-24 object-contain hover:scale-110 transition-transform duration-300"
      on:error={(e) => {
        e.target.src = `https://via.placeholder.com/96x96/E5E7EB/6B7280?text=${poke.name.charAt(0)}`;
      }}
    />
    {#if poke.generation}
      <div class="absolute bottom-2 left-2">
        <div class="badge badge-outline badge-sm">Gen {poke.generation}</div>
      </div>
    {/if}
  </figure>
  
  <div class="card-body p-4">
    <h2 class="card-title text-lg font-bold text-gray-800 mb-1">
      {poke.name}
    </h2>
    <p class="text-sm text-gray-600 mb-3">{poke.species}</p>
    
    <!-- Pokemon Types -->
    <div class="flex gap-1 mb-3">
      {#each poke.types as type}
        <TypeBadge {type} size="sm" />
      {/each}
    </div>
    
    <!-- Basic Stats Preview -->
    {#if poke.baseStats}
      <div class="grid grid-cols-2 gap-2 mb-3 text-xs">
        <div class="flex items-center gap-1">
          <Heart size={12} class="text-red-500" />
          <span class="font-semibold">HP:</span> 
          <span>{poke.baseStats.hp || 0}</span>
        </div>
        <div class="flex items-center gap-1">
          <Swords size={12} class="text-orange-500" />
          <span class="font-semibold">ATK:</span> 
          <span>{poke.baseStats.attack || 0}</span>
        </div>
        <div class="flex items-center gap-1">
          <Shield size={12} class="text-blue-500" />
          <span class="font-semibold">DEF:</span> 
          <span>{poke.baseStats.defense || 0}</span>
        </div>
        <div class="flex items-center gap-1">
          <Zap size={12} class="text-yellow-500" />
          <span class="font-semibold">SPD:</span> 
          <span>{poke.baseStats.speed || 0}</span>
        </div>
      </div>
    {/if}
    
    <!-- View Details Button -->
    <div class="card-actions justify-end mt-2">
      <a href="/pokemon/{poke.id}" class="btn btn-primary btn-sm hover:btn-secondary transition-colors">
        View Details
      </a>
    </div>
  </div>
</div>
