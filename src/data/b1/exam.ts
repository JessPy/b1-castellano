/**
 * Treino no formato da prova escrita B1 (Instituto de Idiomas, Universidad de Sevilla):
 * comprensión lectora (3 tareas), comprensión auditiva (3 tareas) e expresión escrita (2 tareas de ~120 palavras).
 */

export interface ExamWritingTask {
  id: string
  type: 'email-informal' | 'email-formal' | 'foro' | 'relato' | 'nota'
  title: string
  prompt: string
}

export const EXAM_WRITING_TYPES: Record<ExamWritingTask['type'], string> = {
  'email-informal': 'E-mail/mensagem a um amigo',
  'email-formal': 'Carta ou e-mail formal',
  foro: 'Opinião em fórum/blog',
  relato: 'Relato de uma experiência',
  nota: 'Nota/aviso curto',
}

/** Tarefas extras no formato do exame (≈120 palavras cada), além das tarefas das semanas do plano. */
export const EXAM_WRITING_TASKS: ExamWritingTask[] = [
  { id: 'x01', type: 'email-informal', title: 'Un fin de semana en Sevilla', prompt: 'Una amiga va a visitarte un fin de semana. Escríbele un correo (≈120 palabras): dile qué planes tienes, qué lugares vais a visitar, qué tiene que traer y cómo llegar a tu casa desde la estación.' },
  { id: 'x02', type: 'email-informal', title: 'Disculpas por no ir a una fiesta', prompt: 'No pudiste ir al cumpleaños de un amigo. Escríbele (≈120 palabras): pide disculpas, explica qué pasó (pasados) y propón un plan para veros pronto.' },
  { id: 'x03', type: 'email-formal', title: 'Reclamación a una tienda', prompt: 'Compraste un producto por internet y llegó roto. Escribe a la empresa (≈120 palabras, usted): cuenta qué compraste y cuándo, qué problema hay y qué solución quieres.' },
  { id: 'x04', type: 'email-formal', title: 'Información sobre un curso', prompt: 'Quieres hacer un curso de cocina española. Escribe a la academia (≈120 palabras): preséntate, explica por qué te interesa y pregunta por horarios, precio y nivel necesario (condicional de cortesía).' },
  { id: 'x05', type: 'foro', title: '¿Vivir en el centro o en las afueras?', prompt: 'En un foro preguntan si es mejor vivir en el centro de la ciudad o en las afueras. Escribe tu opinión (≈120 palabras) con ventajas, desventajas y tu experiencia (creo que / no creo que + subjuntivo).' },
  { id: 'x06', type: 'foro', title: 'Las redes sociales', prompt: 'Un blog pregunta: «¿Las redes sociales nos acercan o nos alejan?». Escribe tu opinión (≈120 palabras) con dos argumentos, un ejemplo personal y una conclusión. Usa conectores (además, sin embargo, por eso).' },
  { id: 'x07', type: 'relato', title: 'Un viaje inolvidable', prompt: 'Cuenta un viaje que nunca vas a olvidar (≈120 palabras): dónde y cuándo fue, cómo era el lugar (imperfecto), qué pasó (indefinido) y qué sentiste.' },
  { id: 'x08', type: 'relato', title: 'Mi primer día en España', prompt: 'Cuenta tu primer día en España (≈120 palabras): cómo te sentías, qué hiciste, algo que te sorprendió y qué has aprendido desde entonces.' },
  { id: 'x09', type: 'email-informal', title: 'Consejos para un examen', prompt: 'Un amigo tiene un examen importante y está muy nervioso. Escríbele (≈120 palabras) con consejos (imperativo, deberías, te recomiendo que…) y deséale suerte (ojalá…).' },
  { id: 'x10', type: 'nota', title: 'Nota para tu compañero de piso', prompt: 'Te vas una semana de viaje. Deja una nota a tu compañero de piso (≈120 palabras): qué tiene que hacer con las plantas y el correo, qué no debe hacer y cuándo vuelves.' },
  { id: 'x11', type: 'foro', title: 'Aprender idiomas', prompt: 'En un foro de estudiantes preguntan cuál es la mejor manera de aprender un idioma. Escribe tu respuesta (≈120 palabras): qué te ha funcionado a ti, qué no y dos recomendaciones.' },
  { id: 'x12', type: 'relato', title: 'Un cambio en mi vida', prompt: 'Escribe sobre un cambio importante en tu vida (≈120 palabras): cómo era tu vida antes, qué pasó y cómo es ahora (dejar de, seguir + gerundio, llevar + tiempo).' },
  { id: 'x13', type: 'email-formal', title: 'Problema en el piso', prompt: 'La calefacción de tu piso no funciona desde hace una semana. Escribe al propietario (≈120 palabras, usted): describe el problema, cuánto tiempo lleva y pide una solución con cortesía.' },
  { id: 'x14', type: 'email-informal', title: 'Planes para las vacaciones', prompt: 'Escribe a un amigo (≈120 palabras) contándole qué harás en las próximas vacaciones (futuro), con quién irás y qué te gustaría hacer si tuvieras más dinero.' },
  { id: 'x15', type: 'foro', title: 'Comida rápida', prompt: 'Una revista pregunta a sus lectores qué opinan de la comida rápida. Escribe tu opinión (≈120 palabras): hábitos en tu país y en España, ventajas, problemas y tu conclusión.' },
  { id: 'x16', type: 'relato', title: 'Una persona importante', prompt: 'Describe a una persona importante en tu vida (≈120 palabras): cómo la conociste, cómo es (ser/estar), qué hacíais juntos y por qué es importante para ti.' },
]

/**
 * Treino de prova diário (fase até o exame). Cada dia da semana tem um foco:
 * seg/qui leitura, ter/sex escuta, qua escrita (2ª tarefa, corrigida), sáb revisar os erros arquivados.
 */
export const EXAM_DRILLS: Record<number, { kind: 'reading' | 'listening' | 'writing' | 'review'; title: string; task: string; minutes: number }> = {
  1: { kind: 'reading', title: 'Treino de prova · Leitura', task: 'Comprensión lectora (Tarea 1): leia o texto da semana no Leitor e responda às perguntas em até 12 minutos, sem dicionário. Depois confira e anote por que errou.', minutes: 20 },
  2: { kind: 'listening', title: 'Treino de prova · Escuta', task: 'Comprensión auditiva: um áudio curto (podcast da lista ou EJEMPLOS EXAMEN do Drive). Primeira escuta: ideia geral; segunda: detalhes (números, datas, opiniões).', minutes: 15 },
  3: { kind: 'writing', title: 'Treino de prova · 2ª tarefa escrita', task: 'Escreva uma tarefa extra no formato do exame (página Escrita → Tarefas de prova), em até 25 minutos, e corrija com IA. Os erros vão para o seu arquivo.', minutes: 25 },
  4: { kind: 'reading', title: 'Treino de prova · Leitura', task: 'Comprensión lectora (Tareas 2 e 3): relacionar textos curtos com anúncios/pessoas e completar um texto com lacunas (conectores, preposições). Use os exemplos do Drive ou um texto já lido no Leitor.', minutes: 20 },
  5: { kind: 'listening', title: 'Treino de prova · Escuta', task: 'Comprensión auditiva: diálogo de 3–4 minutos (Notes in Spanish ou Easy Spanish). Escreva 5 informações concretas que ouviu e confira com a transcrição.', minutes: 15 },
  6: { kind: 'review', title: 'Revisar meus erros', task: 'Página Escrita → Meus erros → Treinar: reescreva os trechos com erro até acertar. Veja em Evolução quais categorias ainda são persistentes.', minutes: 15 },
}
