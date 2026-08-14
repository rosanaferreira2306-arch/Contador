function iniciarContagem() {
	let numeroInicial = Number(document.getElementById('inicio').value);
	let numeroFinal = Number(document.getElementById('final').value);
	let telaResultado = document.getElementById('tela-resultado');

	if (document.getElementById('inicio').value === '' || document.getElementById('final').value === '') {
		telaResultado.innerHTML = 'ERRO: Preencha todos os campos.';
		return;
	}

	if (isNaN(numeroInicial) || isNaN(numeroFinal)) {
		telaResultado.innerHTML = 'ERRO: Valores devem ser números.';
		return;
	}

	telaResultado.innerHTML = `Contando de ${numeroInicial} até ${numeroFinal}: <br>`;

	if (numeroInicial <= numeroFinal) {
		for (let contadora = numeroInicial; contadora <= numeroFinal; contadora++) {
			telaResultado.innerHTML += `${contadora} `;
		}
	} else {
		for (let contadora = numeroInicial; contadora >= numeroFinal; contadora--) {
			telaResultado.innerHTML += `${contadora} `;
		}
	}

	telaResultado.innerHTML += '<br>FIM';
}