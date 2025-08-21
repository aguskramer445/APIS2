const container = document.getElementById('pokemon-container');
const searchInput = document.getElementById('search');

const getPokemon = async (query) => {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`);
  if (!res.ok) throw new Error("Not found");
  return res.json();
};

const createCard = (pokemon) => {
  return `
    <div class="card">
      <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
      <h3>${pokemon.name[0].toUpperCase() + pokemon.name.slice(1)}</h3>
    </div>
  `;
};

const showPokemons = async (total = 9) => {
  container.innerHTML = '';
  for (let i = 1; i <= total; i++) {
    try {
      const pokemon = await getPokemon(i);
      container.innerHTML += createCard(pokemon);
    } catch {}
  }
};

const searchPokemon = async () => {
  const query = searchInput.value.trim().toLowerCase();
  container.innerHTML = '';
  if (!query) return showPokemons();
  try {
    const pokemon = await getPokemon(query);
    container.innerHTML = createCard(pokemon);
  } catch {
    container.innerHTML = '<p>Pokémon not found.</p>';
  }
};

searchInput.addEventListener('input', searchPokemon);

showPokemons();
