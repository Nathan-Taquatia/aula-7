console.log('teste')
const filmes = [

{
    nome:"shrek",
    dataLançamento:2025,
    linguagem: "ingles",
    favorito: true
},

{
    nome:"sonic",
    dataLançamento:2025,
    linguagem:"mandarim",
    favorito:false
},

{
    nome: "batima",
    dataLançamento:1820,
    linguagem: "mongol",
favorito:true
}


]
const filmeOdiados = filmes.filter(filme => filme.favorito===false);
console.log('Os filmes não favoritos são: ',filmeOdiados);