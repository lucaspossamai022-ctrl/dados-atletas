class Atleta {
  constructor(nome, idade, peso, altura, notas) {
    this.nome = nome;
    this.idade = idade;
    this.peso = peso;
    this.altura = altura;
    this.notas = notas;
  }
 calculaCategoria() {
    if (this.idade >= 9 && this.idade <= 11) {
      return "Infantil";
    } else if (this.idade >= 12 && this.idade <= 13) {
      return "Juvenil";
    } else if (this.idade >= 14 && this.idade <= 15) {
      return "Intermediário";
    } else if (this.idade >= 16 && this.idade <= 30) {
      return "Adulto";
    } else {
      return "Sem categoria";
    }
  }
  calculaIMC() {
    return this.peso / (this.altura * this.altura)
  } calculaMediaValida() {
    let notasOrdenadas = this.notas.slice().sort((a, b) => a - b);
    notasOrdenadas.shift();
    notasOrdenadas.pop();

    let soma = notasOrdenadas.reduce((total, n) => total + n, 0);
    return (soma / notasOrdenadas.length).toFixed(2);
  }
  obtemNomeAtleta() {
    return this.nome
  } obtemIdadeAtleta() {
    return this.idade
  } obtemPesoAtleta() {
    return this.peso
  } obtemNotasAtleta() {
    return this.notas
  } obtemCategoria() {
    return this.calculaCategoria()
  }
    obtemAlturaAtleta(){
      return this.altura
    }
  obtemIMC() {
    return this.calculaIMC()
  }
  obtemMediaValida() {
    return this.calculaMediaValida()
  }
}
const atleta1 = new Atleta("Cesar Abascal",
    30, 80, 1.70, [10, 9.34, 8.42, 10, 7.88]);
console.log(`Nome: ${atleta1. obtemNomeAtleta()}`)
console.log(`Idade: ${atleta1.obtemIdadeAtleta()}`)
console.log(`Peso: ${atleta1.obtemPesoAtleta()}`)
console.log(`Altura: ${atleta1.obtemAlturaAtleta()}`)
console.log(`Notas: ${atleta1.obtemNotasAtleta()}`)
console.log(`Categoria: ${atleta1.obtemCategoria()}`)
console.log(`IMC: ${atleta1.obtemIMC()}`)
console.log(`Média válida: ${atleta1.obtemMediaValida()}`)
console.log("-------------------")
const atleta2 = new Atleta("Fernando Puntel", 32, 81, 1.71, [8, 10, 10, 7, 9.33]);
console.log(`Nome: ${atleta2.obtemNomeAtleta()}`)
console.log(`Idade: ${atleta2.obtemIdadeAtleta()}`)
console.log(`Peso: ${atleta2.obtemPesoAtleta()}`)
console.log(`Altura: ${atleta2.obtemAlturaAtleta()}`)
console.log(`Notas: ${atleta2.obtemNotasAtleta()}`)
console.log(`Categoria: ${atleta2.obtemCategoria()}`)
console.log(`IMC: ${atleta2.obtemIMC()}`)
console.log(`Média válida: ${atleta2.obtemMediaValida()}`)
console.log("-------------------")
const atleta3 = new Atleta("Daiane Jelinsky", 25, 75, 1.68, [7, 10, 9.5, 9.5, 8]);
console.log(`Nome: ${atleta3.obtemNomeAtleta()}`)
console.log(`Idade: ${atleta3.obtemIdadeAtleta()}`)
console.log(`Peso: ${atleta3.obtemPesoAtleta()}`)
console.log(`Altura: ${atleta3.obtemAlturaAtleta()}`)
console.log(`Notas: ${atleta3.obtemNotasAtleta()}`)
console.log(`Categoria: ${atleta3.obtemCategoria()}`)
console.log(`IMC: ${atleta3.obtemIMC()}`)
console.log(`Média válida: ${atleta3.obtemMediaValida()}`)
console.log("-------------------")
const atleta4 = new Atleta("Bruno Castro", 28, 83, 1.74, [10, 10, 10, 9, 9.5])
console.log(`Nome: ${atleta4.obtemNomeAtleta()}`)
console.log(`Idade: ${atleta4.obtemIdadeAtleta()}`)
console.log(`Peso: ${atleta4.obtemPesoAtleta()}`)
console.log(`Altura: ${atleta4.obtemAlturaAtleta()}`)
console.log(`Notas: ${atleta4.obtemNotasAtleta()}`)
console.log(`Categoria: ${atleta4.obtemCategoria()}`)
console.log(`IMC: ${atleta4.obtemIMC()}`)
console.log(`Média válida: ${atleta4.obtemMediaValida()}`)
