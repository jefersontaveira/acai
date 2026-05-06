// js/api.js

const BASE_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR6Kw3cap2nFqFfBDF_8RR-hGWlJKwaQIdE2wUVdxclxRkARk94EeeoimTlrI9X_z2JMey7H33-1lBZ/pub?gid=996401136&single=true&output=csv';
const SHEET_URL = `${BASE_URL}&t=${new Date().getTime()}`;

/**
 * Busca os dados da planilha e os converte em objetos JS
 */
async function fetchMenuData() {
    try {
        const response = await fetch(SHEET_URL);
        const data = await response.text();
        return parseCSV(data);
    } catch (error) {
        console.error("Erro ao carregar dados do Google Sheets:", error);
        return [];
    }
}
/**
 * Converte o texto CSV em um Array de Objetos
 */
function parseCSV(csvText) {
    const lines = csvText.split('\n');
    const result = [];
    const headers = lines[0].split(',');

    for (let i = 1; i < lines.length; i++) {
        const obj = {};
        const currentLine = lines[i].split(',');

        headers.forEach((header, index) => {
            obj[header.trim().toLowerCase()] = currentLine[index]?.trim();
        });
        result.push(obj);
    }
    return result;
}

// Objeto com as regras de negócio extraídas do banner 
const REGRAS_NEGOCIO = {
    "300ml": { preco: 15, limiteAcomp: 4, limiteCreme: 1 },
    "500ml": { preco: 20, limiteAcomp: 4, limiteCreme: 2 },
    "700ml": { preco: 30, limiteAcomp: 5, limiteCreme: 2 },
    "900ml": { preco: 40, limiteAcomp: 6, limiteCreme: 2 }
};