import { BookOpen, Building2, Car, Globe, Map, MessageCircleQuestion, Newspaper, Users, type LucideIcon } from 'lucide-react'

export const CATEGORY_INFO: Record<string, { icon: LucideIcon; art: string; description: string }> = {
  noticias: { icon: Newspaper, art: 'skyline', description: 'O que está mexendo com a vizinhança.' },
  online: { icon: Globe, art: 'online', description: 'A Leonida conectada: o que se sabe.' },
  guias: { icon: BookOpen, art: 'gamepad', description: 'Serviço ao morador, sem enrolação.' },
  mapa: { icon: Map, art: 'keys', description: 'Bairros, estradas e cantos do estado.' },
  personagens: { icon: Users, art: 'duo', description: 'Gente que dá o que falar.' },
  veiculos: { icon: Car, art: 'garage', description: 'O que roda, navega e voa por aqui.' },
  rockstar: { icon: Building2, art: 'highway', description: 'Empresas e plataformas que mexem com a cidade.' },
  rumores: { icon: MessageCircleQuestion, art: 'monitor', description: 'O que andam dizendo, ainda sem confirmação.' },
}
