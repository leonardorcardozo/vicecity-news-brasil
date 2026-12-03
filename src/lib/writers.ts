// Redatores fictícios do ViceCity News Brasil (personagens, não pessoas reais).
import type { Post } from '../types'

export const WRITERS = {
  dodo: { name: 'Dolores “Dodô” Amaral', age: 58, beat: 'Editora-chefe', motto: 'Com fonte ou não sai.' },
  tico: { name: 'Tico Valdez', age: 34, beat: 'Ruas de Vice City', motto: 'Eu vi a esquina, agora vamos aos fatos.' },
  maya: { name: 'Maya Ferreira', age: 29, beat: 'Golpes, tecnologia e guias', motto: 'Tranca a porta digital.' },
  nina: { name: 'Nina Prado', age: 41, beat: 'Boca do Povo e Do Lado de Lá', motto: 'Ouvi dizer não é notícia.' },
}

export function writerFor(post: Post) {
  // O autor escolhido no painel vale mais que a regra automática.
  const chosen = Object.values(WRITERS).find((w) => w.name === post.author)
  if (chosen) return chosen
  if (post.verification === 'rumor' || post.category === 'rockstar') return WRITERS.nina
  if (post.verification === 'guia') return WRITERS.maya
  if (['mapa', 'personagens', 'veiculos'].includes(post.category)) return WRITERS.tico
  return WRITERS.dodo
}
