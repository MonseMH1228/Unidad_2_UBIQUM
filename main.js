import{ fetchJson, makeUserRows} from './scripts/html.js';

const API_URL = 'http://localhost:3000/diputados';

async function  loadDiputados() {
    const data = await fetchJson(API_URL);
    document.querySelector('#table_diputados').innerHTML = makeUserRows(data);
    
}

loadDiputados();