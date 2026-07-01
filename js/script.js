
const curiosidades=[
"Jack Sparrow foi inspirado parcialmente no guitarrista Keith Richards.",
"A Black Pearl é considerada o navio mais rápido da franquia.",
"O primeiro filme foi lançado em 2003.",
"Davy Jones foi criado com captura de movimentos inovadora para a época.",
"Grande parte das filmagens ocorreu no Caribe."
];
function mostrarCuriosidade(){
 const i=Math.floor(Math.random()*curiosidades.length);
 document.getElementById("curiosidade").innerHTML=curiosidades[i];
}
