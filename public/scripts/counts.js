const main = document.querySelector("body");
const ahora = new Date();
const footerDate = document.querySelector('.date');

const opciones = {
    timeZone: "America/Panama",
    dateStyle: 'full',
    timeStyle: 'long',
    hour12: false, 
  };

  const formatoConZona = new Intl.DateTimeFormat("es-PA", opciones).format(ahora);
  
const url = `https://visits-christian-guardias-projects.vercel.app/count`;    
const dominio = window.location.origin;

function count() {
    let analyticsData = {
        id: 7,
        count: 1,
        domain: dominio,
        date: `última vista: ${formatoConZona}`,
        clicks: 0,
    };

    navigator.sendBeacon(url, JSON.stringify(analyticsData));  
};


function cli(e) {
    // console.log(e.target.tagName)
    if(e.target.tagName === "A" || e.target.tagName === "P" || e.target.tagName === "BUTTON") {

        let analyticsData = {
            id: 7,
            count: 0,
            domain: dominio,
            date: `última vista: ${formatoConZona}`,
            clicks: 1,
        };
        navigator.sendBeacon(url, JSON.stringify(analyticsData));
    }
}

main.addEventListener('click', cli);


count();

const menu = document.querySelector('.btn-menu');
const nav = document.querySelector('.nav-links')

menu.addEventListener('click', (e) => {
    nav.classList.toggle('show');

    navListen();
});

function navListen() {
    nav.addEventListener('click', (e) => {
        if(e.target.tagName == 'A') nav.classList.remove('show');
    })
}


footerDate.append(ahora.getFullYear());