import { BookOpen, Building2, Car, Globe, Map, MessageCircleQuestion, Newspaper, Users, type LucideIcon } from 'lucide-react'

export const CATEGORY_INFO: Record<string, { icon: LucideIcon; art: string; description: string }> = {
  noticias: { icon: Newspaper, art: 'skyline', description: 'O que está acontecendo em torno de GTA VI.' },
  online: { icon: Globe, art: 'online', description: 'Tudo sobre o futuro multiplayer.' },
  guias: { icon: BookOpen, art: 'gamepad', description: 'Dicas práticas para aproveitar melhor o jogo.' },
  mapa: { icon: Map, art: 'keys', description: 'Regiões e cenários do estado de Leonida.' },
  personagens: { icon: Users, art: 'duo', description: 'Quem é quem na história.' },
  veiculos: { icon: Car, art: 'garage', description: 'Carros, motos, barcos e aeronaves.' },
  rockstar: { icon: Building2, art: 'highway', description: 'Anúncios, números e bastidores da desenvolvedora.' },
  rumores: { icon: MessageCircleQuestion, art: 'monitor', description: 'O que circula por aí e ainda não foi confirmado.' },
}
