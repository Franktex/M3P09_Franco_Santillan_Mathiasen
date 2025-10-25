const generar_tabla = () => {
    let tabla = document.createElement('table');

    let encabezado = tabla.createTHead();
    let filaEncabezado = encabezado.insertRow(0);
    filaEncabezado.insertCell(0).textContent = 'Celda de fila 0, columna 0';
    filaEncabezado.insertCell(1).textContent = 'Celda de fila 0, columna 1';
    filaEncabezado.insertCell(2).textContent = 'Celda de fila 0, columna 2';
    
    let cuerpo = tabla.createTBody();
    let filaCuerpo = cuerpo.insertRow(0);
    filaCuerpo.insertCell(0).textContent = 'Celda de fila 1, columna 0';
    filaCuerpo.insertCell(1).textContent = 'Celda de fila 1, columna 1';
    filaCuerpo.insertCell(2).textContent = 'Celda de fila 1, columna 2';

    let pie = tabla.createTFoot();
    let filaPie = pie.insertRow(0);
    filaPie.insertCell(0).textContent = 'Celda de fila 2, columna 0';
    filaPie.insertCell(1).textContent = 'Celda de fila 2, columna 1';
    filaPie.insertCell(2).textContent = 'Celda de fila 2, columna 2';

    document.getElementById('tablita').appendChild(tabla);
}