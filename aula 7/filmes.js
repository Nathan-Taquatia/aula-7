const filmes = [
 {
 "nome": "O Labirinto do Fauno",
 "lancamento": 2006,
 "diretores": ["Guillermo del Toro"],
 "generos": ["Fantasia"]
 },
 {
 "nome": "As Crônicas de Nárnia: O Leão, a Feiticeira e o Guarda-Roupa",
 "lancamento": 2005,
 "diretores": ["Andrew Adamson"],
 "generos": ["Fantasia", "Aventura"]
 }

 
];

function extrairNomeELancamento(filmesArray) {
  const resultado = [];

  filmesArray.forEach(filme => {
    resultado.push({
      nome: filme.nome,
      lancamento: filme.lancamento
    });
  });

  return resultado;
}
const filmesNome = extrairNomeELancamento(filmes);
console.log(filmesNome);
