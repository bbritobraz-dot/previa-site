/* Imóveis: exemplos + os cadastrados pelo painel (salvos neste aparelho) */
const JN = {
  whats: '5534999622714',
  chave: 'jn_imoveis_v1',
  exemplos: [
    { id: 'ex1', titulo: 'Casa térrea com área gourmet', tipo: 'Casa', finalidade: 'Venda', bairro: 'Granja Marileusa', preco: 'R$ 890.000', quartos: 3, vagas: 2, area: 180, foto: 'fotos/1.jpg', destaque: true, desc: 'Suíte master, área gourmet integrada e acabamento de alto padrão.' },
    { id: 'ex2', titulo: 'Sobrado moderno em condomínio', tipo: 'Casa', finalidade: 'Venda', bairro: 'Morada da Colina', preco: 'R$ 1.350.000', quartos: 4, vagas: 3, area: 260, foto: 'fotos/2.jpg', destaque: true, desc: 'Condomínio fechado, piscina e muito espaço para a família.' },
    { id: 'ex3', titulo: 'Apartamento 2 quartos com varanda', tipo: 'Apartamento', finalidade: 'Venda', bairro: 'Santa Mônica', preco: 'R$ 389.000', quartos: 2, vagas: 1, area: 68, foto: 'fotos/5.jpg', desc: 'Perto da UFU, lazer completo e ótima opção para o primeiro imóvel.' },
    { id: 'ex4', titulo: 'Apartamento mobiliado', tipo: 'Apartamento', finalidade: 'Aluguel', bairro: 'Centro', preco: 'R$ 2.400/mês', quartos: 2, vagas: 1, area: 72, foto: 'fotos/4.jpg', desc: 'Pronto para morar, sala ampla e cozinha planejada.' },
    { id: 'ex5', titulo: 'Casa com quintal amplo', tipo: 'Casa', finalidade: 'Venda', bairro: 'Jardim Karaíba', preco: 'R$ 720.000', quartos: 3, vagas: 2, area: 160, foto: 'fotos/6.jpg', desc: 'Rua tranquila, quintal com espaço para piscina.' },
    { id: 'ex6', titulo: 'Lançamento: residencial com lazer', tipo: 'Apartamento', finalidade: 'Lançamento', bairro: 'Gávea', preco: 'Consulte', quartos: 3, vagas: 2, area: 92, foto: 'fotos/8.jpg', desc: 'Entrada facilitada e uso do FGTS. Condições na planta.' }
  ],
  meus() { try { return JSON.parse(localStorage.getItem(this.chave)) || []; } catch (e) { return []; } },
  salvar(lista) { localStorage.setItem(this.chave, JSON.stringify(lista)); },
  todos() { return [...this.meus(), ...this.exemplos]; },
  linkWhats(texto) { return 'https://wa.me/' + this.whats + '?text=' + encodeURIComponent(texto); }
};
