export async function fetchJson(url) {
    const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Error al obtener los datos');
        }
    return response.json();
}

export function makeUserRows(diputados) {
    return diputados.map(diputados => `
    <tr>
        <td>${diputados.first_name +' '+diputados.last_name}</td>
        <td>${diputados.party}</td>
        <td>${diputados.state}</td>
        <td>${yearsActive(diputados.begin_date, diputados.end_date)}</td>
    </tr>
    `).join('');
}


function yearsActive(beginDate, endDate) {
  const startYear = new Date(beginDate).getFullYear();
  const endYear = endDate
    ? new Date(endDate).getFullYear()
    : new Date().getFullYear();

  return endYear - startYear;
}
