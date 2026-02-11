const contenuto = document.getElementById("des");
const searchArea = document.getElementById("searchInput");


async function mostraDescrizione(sender){
    const response = await fetch("test.json");
    const data = await response.json();
    data.forEach(element => {
        if(element.nome === sender.getAttribute("id")){
            contenuto.textContent = element.descrizione;
        }
    });
}

async function cercaGiochi() {
    const response = await fetch("test.json");
    const data = await response.json();
    const r = searchArea.value.toLowerCase().trim();
    console.log(data)
    const risultati = data.filter(item => {
        return item.nome.toLowerCase().trim().includes(r);
    });
    document.body.innerHTML += `<p>${JSON.stringify(risultati)}</p>`
}