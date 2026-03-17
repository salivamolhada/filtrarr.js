const usuarios= [ //Cria variável que vai armazenar uma lista (Array)
    {nome: "Carlos", idade:32},
    {nome: "Ana", idade:28},
    {nome: "Felipe", idade:40},
];

//Encontrando um objeto - o find vai buscar - "===" é exatamente igual
const ana= usuarios.find(usuario => usuario.nome === "Ana");
console.log(ana);

//Filtrando objetos
const usuarioAcimade30 = usuarios.filter(usuario => usuario.idade >30);
console.log(usuarioAcimade30);

//Ordenando objetos por idade
const usuariosOrdenadosPorIdade2= usuarios.sort ((b,a) => b.idade - a.idade);
console.log(usuariosOrdenadosPorIdade2);
