const contenuto = document.getElementById("des");
const searchArea = document.getElementById("searchInput");

async function loadJSON() {
  const response = await fetch('games.json');
  return response.json();
}

async function mostraDescrizione(sender){
    const games = await loadJSON();
    data.forEach(element => {
        if(element.nome === sender.getAttribute("id")){
            contenuto.textContent = element.descrizione;
        }
    });
}

async function cercaGiochi() {
    const games = await loadJSON();
    const r = searchArea.value.toLowerCase().trim();
    console.log(data)
    const risultati = data.filter(item => {
        return item.nome.toLowerCase().trim().includes(r);
    });
    document.body.innerHTML += `<p>${JSON.stringify(risultati)}</p>`

}
