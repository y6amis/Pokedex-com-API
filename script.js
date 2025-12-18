const pokeContainer = document.querySelector("#pokeContainer")
const pokemonCount = 151

const colors = {
    fire: '#fcc09eff',
    grass: '#bfffa2ff',
    electric: '#ffea7fff',
    water: '#8ab8fdff',
    ground: '#d9ac7fff',
    rock: '#b9b5b1ff',
    fairy: '#ffbae3ff',
    poison: '#e197faff',
    bug: '#99c770ff',
    dragon: '#97b3e6',
    psychic: '#b56af2ff',
    flying: '#daeef7ff',
    fighting: '#ece9c4ff',
    normal: '#f5e8e5ff'
}


const mainTypes = Object.keys(colors);

const fetchPokemons = async () => {
    for (let i = 1; i <= pokemonCount; i++) {
        await getPokemons(i)
    }
}

const getPokemons = async (id) =>{
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`
    const resp = await fetch(url)
    const data = await resp.json()
    createPokemonCard(data)
} 

const createPokemonCard = (poke) =>{
    const card = document.createElement('div')
    card.classList.add("pokemon")

    const name = poke.name[0].toUpperCase() + poke.name.slice(1)
    const id = poke.id.toString().padStart(3,'0')

    const pokeTypes = poke.types.map(type => type.type.name)
    const type = mainTypes.find(type => pokeTypes.indexOf(type) > -1)
    const color = colors[type]

    card.style.backgroundColor = color

    const pokemonInnerHTML = `
    <div class="imgContainer">
            <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${poke.id}.png" alt="${name}">
        </div>
        <div class="info">
            <span class="number">#${id}</span>
            <h3 class="name">${name}</h3>
            <small class="type">Type: <span>${type}</span></small>
        </div>
    `

    card.innerHTML = pokemonInnerHTML

    pokeContainer.appendChild(card)
}

fetchPokemons()