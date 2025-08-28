// Gerenciador de lista de nomes com métodos de array e interação contínua

let nomes = [];

while (true) {
	let opcao = prompt(
		'Escolha uma opção:\n' +
		'1 - Adicionar nome\n' +
		'2 - Filtrar nomes por letra\n' +
		'3 - Buscar nome específico\n' +
		'4 - Transformar nomes em maiúsculas\n' +
		'5 - Verificar se todos têm mais de 3 caracteres\n' +
		'6 - Sair'
	);

	if (opcao === '1') {
		let nome = prompt('Digite o nome para adicionar:');
		if (nome) {
			nomes.push(nome);
			console.log('Lista atualizada:', nomes);
		}
	} else if (opcao === '2') {
		let letra = prompt('Filtrar nomes que começam com qual letra?');
		if (letra) {
			let filtrados = nomes.filter(n => n[0]?.toLowerCase() === letra.toLowerCase());
			console.log('Nomes filtrados:', filtrados);
		}
	} else if (opcao === '3') {
		let busca = prompt('Digite o nome para buscar:');
		if (busca) {
			let encontrado = nomes.find(n => n === busca);
			if (encontrado) {
				console.log('Nome encontrado:', encontrado);
			} else {
				console.log('Nome não encontrado.');
			}
		}
	} else if (opcao === '4') {
		let maiusculos = nomes.map(n => n.toUpperCase());
		console.log('Nomes em maiúsculas:', maiusculos);
	} else if (opcao === '5') {
		let todosMaiorQue3 = nomes.every(n => n.length > 3);
		console.log('Todos os nomes têm mais de 3 caracteres?', todosMaiorQue3);
	} else if (opcao === '6') {
		console.log('Encerrando programa.');
		break;
	} else {
		console.log('Opção inválida. Tente novamente.');
	}
}
