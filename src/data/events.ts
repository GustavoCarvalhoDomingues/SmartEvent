import { ref, computed } from 'vue';

// Definição da interface para um evento (opcional, mas boa prática com TypeScript)
interface Evento {
  id: number;
  titulo: string;
  data: string;
  local: string;
  imagem: string;
  descricao: string;
}

// Dados simulados de eventos
const _mockEventos: Evento[] = [
  { id: 1, titulo: 'Show de Rock', data: '15/04/2026', local: 'Arena Central', imagem: 'https://picsum.photos/seed/rock/400/200', descricao: 'Uma noite inesquecível com o melhor do rock clássico.' },
  { id: 2, titulo: 'Workshop de Vue.js', data: '20/04/2026', local: 'Hub de Inovação', imagem: 'https://picsum.photos/seed/vue/400/200', descricao: 'Aprenda Composition API do zero com especialistas.' },
  { id: 3, titulo: 'Meia Maratona', data: '25/04/2026', local: 'Parque da Cidade', imagem: 'https://picsum.photos/seed/run/400/200', descricao: 'Prepare o fôlego para o maior evento esportivo do ano.' },
  { id: 4, titulo: 'Feira de Artesanato', data: '01/05/2026', local: 'Praça Principal', imagem: 'https://picsum.photos/seed/art/400/200', descricao: 'Descubra talentos locais e produtos únicos.' }
];

// Estados reativos para eventos e favoritos
export const eventos = ref<Evento[]>(_mockEventos );
export const favoritos = ref<number[]>([]); // Começa vazio, ou pode carregar do localStorage

// Função para alternar o status de favorito
export const toggleFavorito = (id: number) => {
  if (favoritos.value.includes(id)) {
    favoritos.value = favoritos.value.filter(favId => favId !== id);
  } else {
    favoritos.value.push(id);
  }
  console.log('Favoritos atuais:', favoritos.value);
  // Em um projeto real, você salvaria isso no localStorage ou em um backend
};

// Exemplo de como carregar favoritos do localStorage ao iniciar (opcional)
const savedFavoritos = localStorage.getItem('smartEventFavoritos');
if (savedFavoritos) {
  try {
    favoritos.value = JSON.parse(savedFavoritos);
  } catch (e) {
    console.error('Erro ao carregar favoritos do localStorage:', e);
  }
}

// Observar mudanças nos favoritos e salvar no localStorage
// watch(favoritos, (newVal) => {
//   localStorage.setItem('smartEventFavoritos', JSON.stringify(newVal));
// }, { deep: true });