const vantagens = 
[
    "Alto desempenho com Virtual DOM",
    "Aprendizado rápido e ampla documentação",
    "Comunidade e Ecossistema",
    "Desenvolvimento de Aplicativos Mobile",
    "Desempenho",
    "Componentes reutilizáveis"
];

let boxaberta = false;

function mostrarVantagens()
{
    const lista = document.getElementById("listaVantagens");
    const box = document.getElementById("vantagensBox");

    if (!boxaberta){
        
        lista.innerHTML = "";

        vantagens.forEach(v => {
        let item = document.createElement("li");
        item.textContent = v;
        lista.appendChild(item);

        box.style.display = "block";
        boxaberta = true;
    });
    } else {
        box.style.display = "none";
        boxaberta = false;
    }
}

const btnTopo = document.getElementById('btnTopo');

window.onscroll = function() {
  if (document.documentElement.scrollTop > 200) {
    btnTopo.style.display = "block";
  } else {
    btnTopo.style.display = "none";
  }
};

btnTopo.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
