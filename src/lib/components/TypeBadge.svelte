<script>
  export let type;
  export let size = 'md';
  
  // Pokemon type color mappings
  const typeColors = {
    'Normal': '#A8A878',
    'Fire': '#F08030', 
    'Water': '#6890F0',
    'Electric': '#F8D030',
    'Grass': '#78C850',
    'Ice': '#98D8D8',
    'Fighting': '#C03028',
    'Poison': '#A040A0',
    'Ground': '#E0C068',
    'Flying': '#A890F0',
    'Psychic': '#F85888',
    'Bug': '#A8B820',
    'Rock': '#B8A038',
    'Ghost': '#705898',
    'Dragon': '#7038F8',
    'Dark': '#705848',
    'Steel': '#B8B8D0',
    'Fairy': '#EE99AC'
  };
  
  $: backgroundColor = typeColors[type] || '#6B7280';
  $: textColor = '#FFFFFF';
</script>

<span 
  class="badge text-white font-semibold {size === 'sm' ? 'badge-sm' : size === 'lg' ? 'badge-lg' : ''}" 
  style="background-color: {backgroundColor}; color: {textColor};"
>
  {type}
</span>
