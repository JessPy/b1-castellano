import { Award, BookOpen, CalendarDays, ChartLine, Dices, GraduationCap, LayoutDashboard, Mic, NotebookPen, PenLine, Settings, type LucideIcon } from 'lucide-react'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  mobile?: boolean
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, mobile: true },
  { to: '/plano', label: 'Plano B1', icon: GraduationCap, mobile: true },
  { to: '/escrita', label: 'Escrita', icon: PenLine, mobile: true },
  { to: '/vocabulario', label: 'Vocabulário', icon: BookOpen, mobile: true },
  { to: '/speaking', label: 'Speaking Studio', icon: Mic },
  { to: '/estudos', label: 'Estudos', icon: NotebookPen },
  { to: '/desafios', label: 'Desafios', icon: Dices },
  { to: '/calendario', label: 'Calendário', icon: CalendarDays },
  { to: '/analytics', label: 'Analytics', icon: ChartLine },
  { to: '/conquistas', label: 'Conquistas', icon: Award },
  { to: '/configuracoes', label: 'Configurações', icon: Settings },
]
