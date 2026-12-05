// Fase 2 (19/01 a 26/03/2027): palavras guiadas por tema do B1, 5 por dia (seg–sex; na semana 8, ter–sáb).
// Formato enxuto: palavra, categoria, tradução, uso, uma frase com {alvo} e, quando há armadilha para brasileiros, um alerta.
import type { DateKey } from '@/types'
import type { PlanWord } from './types'

type Entry = [w: string, cat: string, pt: string, uso: string, es: string, esPt: string, alerta?: string]

const slug = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

function day(d: DateKey, entries: Entry[]): PlanWord[] {
  return entries.map(([w, cat, pt, uso, es, esPt, alerta]) => ({ id: `f2-${slug(w)}`, d, w, cat, pt, uso, ex: [[es, esPt]], ...(alerta ? { alerta } : {}) }))
}

export const WORDS_PHASE2: PlanWord[] = [
  // ---------------- Semana 8 · Trabajo y futuro ----------------
  ...day('2027-01-19', [
    ['el puesto (de trabajo)', 'substantivo', 'o cargo, a vaga', 'Para falar de vagas e cargos numa empresa.', 'Han abierto un {puesto} de recepcionista en el hotel.', 'Abriram uma vaga de recepcionista no hotel.'],
    ['el sueldo', 'substantivo', 'o salário', 'Mais comum que "salario" na fala.', 'Con este {sueldo} no puedo pagar el alquiler.', 'Com este salário não consigo pagar o aluguel.'],
    ['la entrevista', 'substantivo', 'a entrevista', 'Entrevista de emprego: hacer/tener una entrevista.', 'Mañana tengo una {entrevista} de trabajo.', 'Amanhã tenho uma entrevista de emprego.'],
    ['el currículum', 'substantivo', 'o currículo', 'enviar / mandar el currículum.', 'He mandado el {currículum} a cinco empresas.', 'Mandei o currículo para cinco empresas.'],
    ['la jornada (laboral)', 'substantivo', 'a jornada de trabalho', 'jornada completa / media jornada / jornada intensiva.', 'Busco un trabajo de media {jornada}.', 'Procuro um trabalho de meio período.'],
  ]),
  ...day('2027-01-20', [
    ['contratar', 'verbo', 'contratar', 'A empresa contrata alguém.', 'La tienda va a {contratar} a dos personas para Navidad.', 'A loja vai contratar duas pessoas para o Natal.'],
    ['despedir', 'verbo (e→i)', 'demitir', 'despedir a alguien = demitir; despedirse = dizer tchau.', 'Lo {despidieron} porque llegaba tarde todos los días.', 'Ele foi demitido porque chegava atrasado todos os dias.', 'despedirse de alguien é "despedir-se"; despedir a alguien é "demitir".'],
    ['estar en el paro', 'expressão', 'estar desempregado', 'el paro = o desemprego (na Espanha).', 'Mi primo {está en el paro} desde marzo.', 'Meu primo está desempregado desde março.', 'Não é "parado": "estar parado" também se ouve, mas "estar en el paro" é o mais comum.'],
    ['jubilarse', 'verbo', 'aposentar-se', 'la jubilación = a aposentadoria; un jubilado.', 'Mi padre se {jubila} el año que viene.', 'Meu pai se aposenta no ano que vem.', 'Falso amigo: "jubilarse" não tem nada a ver com júbilo.'],
    ['el ascenso', 'substantivo', 'a promoção (no trabalho)', 'conseguir un ascenso; ascender.', 'Le han dado un {ascenso} y ahora es jefa de equipo.', 'Deram uma promoção para ela e agora é chefe de equipe.', 'Promoção de preço é "oferta", não "promoción" no sentido de cargo.'],
  ]),
  ...day('2027-01-21', [
    ['las prácticas', 'substantivo (plural)', 'o estágio', 'hacer prácticas en una empresa.', 'Este verano voy a hacer {prácticas} en un laboratorio.', 'Neste verão vou fazer estágio em um laboratório.'],
    ['los requisitos', 'substantivo (plural)', 'os requisitos', 'cumplir los requisitos.', 'No cumplo todos los {requisitos}, pero voy a intentarlo.', 'Não cumpro todos os requisitos, mas vou tentar.'],
    ['la plantilla', 'substantivo', 'o quadro de funcionários', 'Na Espanha, "plantilla" = os empregados de uma empresa.', 'La empresa tiene una {plantilla} de cincuenta personas.', 'A empresa tem um quadro de cinquenta pessoas.', 'Também significa "palmilha" e "modelo/template".'],
    ['el turno', 'substantivo', 'o turno; a vez', 'turno de mañana/noche; ¿quién tiene el turno? = de quem é a vez?', 'Esta semana trabajo en el {turno} de noche.', 'Esta semana trabalho no turno da noite.'],
    ['autónomo/a', 'adjetivo/substantivo', 'autônomo, trabalhador por conta própria', 'ser autónomo / trabajar como autónomo.', 'Mi hermana trabaja como {autónoma}: es diseñadora.', 'Minha irmã trabalha como autônoma: é designer.'],
  ]),
  ...day('2027-01-22', [
    ['a lo mejor', 'expressão', 'talvez', 'Sempre com indicativo.', '{A lo mejor} cambio de trabajo el año que viene.', 'Talvez eu mude de emprego no ano que vem.', 'Nunca com subjuntivo: ✗ a lo mejor cambie.'],
    ['seguramente', 'advérbio', 'provavelmente', 'Alta probabilidade, não "com segurança".', '{Seguramente} lloverá mañana.', 'Provavelmente vai chover amanhã.', 'Falso amigo: "seguramente" = provavelmente, não "com certeza".'],
    ['puede que', 'expressão', 'pode ser que', 'Sempre com subjuntivo.', '{Puede que} llegue un poco tarde.', 'Pode ser que eu chegue um pouco atrasada.'],
    ['dentro de', 'preposição', 'daqui a (tempo)', 'dentro de + tempo = daqui a.', '{Dentro de} un mes empiezo el nuevo trabajo.', 'Daqui a um mês começo o novo trabalho.'],
    ['algún día', 'expressão', 'algum dia', 'Planos e sonhos sem data.', '{Algún día} me gustaría vivir en Barcelona.', 'Algum dia eu gostaria de morar em Barcelona.'],
  ]),
  ...day('2027-01-23', [
    ['plantearse', 'verbo', 'considerar, cogitar', 'plantearse + infinitivo/algo.', 'Me {planteo} hacer un máster en España.', 'Estou pensando em fazer um mestrado na Espanha.'],
    ['el reto', 'substantivo', 'o desafio', 'un gran reto; ser todo un reto.', 'Hablar en público es un {reto} para mí.', 'Falar em público é um desafio para mim.'],
    ['ganarse la vida', 'expressão', 'ganhar a vida', 'ganarse la vida + gerundio/como.', 'Se {gana la vida} dando clases de inglés.', 'Ele ganha a vida dando aulas de inglês.'],
    ['echar una mano', 'expressão', 'dar uma mão, ajudar', 'echar una mano a alguien.', '¿Me {echas una mano} con la mudanza?', 'Você me dá uma mão com a mudança?'],
    ['tener en cuenta', 'expressão', 'levar em conta', 'Hay que tener en cuenta que…', '{Ten en cuenta} que el examen dura tres horas.', 'Leve em conta que a prova dura três horas.'],
  ]),

  // ---------------- Semana 9 · Viajes, transporte e imprevistos ----------------
  ...day('2027-01-25', [
    ['el billete de ida y vuelta', 'substantivo', 'a passagem de ida e volta', 'Na Espanha: billete (de tren, de avión); entrada (de cine).', 'Compré un {billete de ida y vuelta} a Madrid.', 'Comprei uma passagem de ida e volta para Madri.', 'Para cinema e show é "entrada", não "billete".'],
    ['el andén', 'substantivo', 'a plataforma (da estação)', 'El tren sale del andén 3.', 'Te espero en el {andén} cinco.', 'Te espero na plataforma cinco.'],
    ['el retraso', 'substantivo', 'o atraso', 'llegar con retraso; el vuelo tiene retraso.', 'El tren llegó con una hora de {retraso}.', 'O trem chegou com uma hora de atraso.'],
    ['perder el tren', 'expressão', 'perder o trem', 'perder = não conseguir pegar (tren, autobús, vuelo).', 'Salí tarde de casa y {perdí el tren}.', 'Saí tarde de casa e perdi o trem.'],
    ['la parada', 'substantivo', 'o ponto (de ônibus), a parada', 'parada de autobús / de metro.', 'Bájate en la próxima {parada}.', 'Desça no próximo ponto.'],
  ]),
  ...day('2027-01-26', [
    ['facturar', 'verbo', 'despachar (bagagem)', 'facturar la maleta en el aeropuerto.', 'Tengo que {facturar} la maleta grande.', 'Tenho que despachar a mala grande.', 'Não é "faturar"; faturar dinheiro = facturar también, mas no aeroporto é despachar.'],
    ['el equipaje de mano', 'substantivo', 'a bagagem de mão', 'Só se pode levar um equipaje de mano.', 'Solo llevo {equipaje de mano}.', 'Só levo bagagem de mão.'],
    ['el alojamiento', 'substantivo', 'a hospedagem', 'buscar alojamiento; alojarse en un hotel.', 'El {alojamiento} en Granada era barato.', 'A hospedagem em Granada era barata.'],
    ['la reserva', 'substantivo', 'a reserva', 'hacer una reserva; reservar.', 'Tengo una {reserva} a nombre de Silva.', 'Tenho uma reserva no nome de Silva.'],
    ['cancelar', 'verbo', 'cancelar', 'cancelar un vuelo / una reserva.', 'Nos {cancelaron} el vuelo por la niebla.', 'Cancelaram nosso voo por causa da neblina.'],
  ]),
  ...day('2027-01-27', [
    ['de repente', 'advérbio', 'de repente', 'Introduz a ação inesperada (indefinido).', 'Estábamos cenando y, {de repente}, se fue la luz.', 'Estávamos jantando e, de repente, a luz acabou.'],
    ['al cabo de', 'expressão', 'depois de, passado(s)', 'al cabo de + tempo.', '{Al cabo de} una hora, llegó el autobús.', 'Depois de uma hora, o ônibus chegou.'],
    ['en ese momento', 'expressão', 'naquele momento', 'Marca um ponto do relato.', '{En ese momento} me di cuenta de que no tenía la cartera.', 'Naquele momento percebi que não estava com a carteira.'],
    ['por fin', 'expressão', 'finalmente, enfim', 'Alívio depois de esperar.', '¡{Por fin} hemos llegado!', 'Enfim chegamos!'],
    ['menos mal', 'expressão', 'ainda bem', 'Alívio: menos mal que…', '{Menos mal} que llevaba paraguas.', 'Ainda bem que eu estava com guarda-chuva.'],
  ]),
  ...day('2027-01-28', [
    ['el atasco', 'substantivo', 'o engarrafamento', 'Na Espanha: atasco; "trancón" é latino.', 'Había un {atasco} enorme en la autovía.', 'Havia um engarrafamento enorme na rodovia.'],
    ['la avería', 'substantivo', 'a pane, o defeito', 'tener una avería; estar averiado.', 'El coche tuvo una {avería} en mitad del viaje.', 'O carro deu pane no meio da viagem.'],
    ['el pinchazo', 'substantivo', 'o pneu furado', 'pinchar una rueda.', 'Tuvimos un {pinchazo} y tardamos dos horas.', 'Tivemos um pneu furado e demoramos duas horas.'],
    ['el seguro', 'substantivo', 'o seguro', 'seguro de viaje / del coche / médico.', '¿Has contratado un {seguro} de viaje?', 'Você contratou um seguro-viagem?'],
    ['la multa', 'substantivo', 'a multa', 'poner una multa; pagar una multa.', 'Me pusieron una {multa} por aparcar mal.', 'Me deram uma multa por estacionar errado.'],
  ]),
  ...day('2027-01-29', [
    ['darse cuenta de', 'expressão', 'perceber, dar-se conta', 'Sempre com DE antes de que/sustantivo.', 'Me {di cuenta de} que había perdido el móvil.', 'Percebi que tinha perdido o celular.', '✗ me di cuenta que → ✓ me di cuenta de que.'],
    ['pasarlo bien', 'expressão', 'divertir-se', 'pasarlo bien/mal/genial/fatal.', '¡Lo {pasamos genial} en Cádiz!', 'A gente se divertiu muito em Cádiz!'],
    ['perderse', 'verbo', 'perder-se', 'Me perdí = me perdi (no caminho).', 'Nos {perdimos} en el barrio de Santa Cruz.', 'Nós nos perdemos no bairro de Santa Cruz.'],
    ['quedarse sin', 'expressão', 'ficar sem', 'quedarse sin batería / dinero / tiempo.', 'Me {quedé sin} batería en mitad del viaje.', 'Fiquei sem bateria no meio da viagem.'],
    ['tener suerte', 'expressão', 'ter sorte', '¡Qué suerte!; tener mala suerte.', '{Tuvimos suerte}: el último tren salía a las doce.', 'Tivemos sorte: o último trem saía à meia-noite.'],
  ]),

  // ---------------- Semana 10 · Prova oral: descrever e opinar ----------------
  ...day('2027-02-01', [
    ['en primer plano', 'expressão', 'em primeiro plano', 'Descrição de foto: o que está na frente.', '{En primer plano} hay una mujer con un perro.', 'Em primeiro plano há uma mulher com um cachorro.'],
    ['al fondo', 'expressão', 'ao fundo', 'Descrição de foto: o que está atrás.', '{Al fondo} se ven unas montañas.', 'Ao fundo veem-se umas montanhas.'],
    ['a la izquierda', 'expressão', 'à esquerda', 'a la izquierda / a la derecha de…', '{A la izquierda} hay un niño comiendo un helado.', 'À esquerda há um menino tomando sorvete.'],
    ['parece que', 'expressão', 'parece que', 'Suposições na descrição.', '{Parece que} están celebrando un cumpleaños.', 'Parece que estão comemorando um aniversário.'],
    ['llevar (ropa)', 'verbo', 'usar, vestir (roupa)', 'Lleva una camiseta roja.', 'El chico {lleva} gafas y una chaqueta azul.', 'O rapaz está de óculos e jaqueta azul.', 'Para roupa, use "llevar", não "usar".'],
  ]),
  ...day('2027-02-02', [
    ['estar de acuerdo', 'expressão', 'concordar', 'estar de acuerdo con alguien EN algo.', '{Estoy de acuerdo} contigo en que es caro.', 'Concordo com você que é caro.', '✗ estoy de acuerdo de que → ✓ en que.'],
    ['tener razón', 'expressão', 'ter razão', 'Tienes toda la razón.', 'Creo que {tienes razón}.', 'Acho que você tem razão.'],
    ['depende', 'expressão', 'depende', 'Depende de + algo.', '{Depende} del precio y del barrio.', 'Depende do preço e do bairro.'],
    ['en cambio', 'conector', 'por outro lado, em compensação', 'Contraste entre duas coisas.', 'Madrid es caro; Sevilla, {en cambio}, es más barata.', 'Madri é cara; Sevilha, por outro lado, é mais barata.'],
    ['por un lado… por otro (lado)', 'conector', 'por um lado… por outro', 'Organiza prós e contras.', '{Por un lado} es cómodo; {por otro}, es muy caro.', 'Por um lado é cômodo; por outro, é muito caro.'],
  ]),
  ...day('2027-02-03', [
    ['a mi modo de ver', 'expressão', 'a meu ver', 'Opinião mais elegante que "creo que".', '{A mi modo de ver}, el transporte público es la solución.', 'A meu ver, o transporte público é a solução.'],
    ['la ventaja', 'substantivo', 'a vantagem', 'tener ventajas e inconvenientes.', 'La gran {ventaja} de vivir en el centro es que vas andando a todas partes.', 'A grande vantagem de morar no centro é que você vai a pé a todo lugar.'],
    ['el inconveniente', 'substantivo', 'a desvantagem, o inconveniente', 'Muito usado no lugar de "desventaja".', 'El único {inconveniente} es el ruido.', 'A única desvantagem é o barulho.'],
    ['merecer la pena', 'expressão', 'valer a pena', 'Também: valer la pena.', 'Esta exposición {merece la pena}.', 'Esta exposição vale a pena.'],
    ['destacar', 'verbo', 'destacar', 'Lo que más destaca es…', 'Me gustaría {destacar} la amabilidad de la gente.', 'Eu gostaria de destacar a gentileza das pessoas.'],
  ]),
  ...day('2027-02-04', [
    ['sin embargo', 'conector', 'no entanto', 'Início de frase, com vírgula depois.', 'Es un buen trabajo. {Sin embargo}, el horario es duro.', 'É um bom trabalho. No entanto, o horário é pesado.'],
    ['además', 'conector', 'além disso', 'Acrescenta um argumento.', 'Es barato y, {además}, está cerca.', 'É barato e, além disso, fica perto.'],
    ['por eso', 'conector', 'por isso', 'Consequência.', 'Llovía mucho; {por eso} nos quedamos en casa.', 'Chovia muito; por isso ficamos em casa.'],
    ['es decir', 'conector', 'ou seja, isto é', 'Explica com outras palavras.', 'Llegaré pasado mañana, {es decir}, el jueves.', 'Chegarei depois de amanhã, ou seja, na quinta.'],
    ['en resumen', 'conector', 'em resumo', 'Fecha um texto ou uma fala.', '{En resumen}, creo que vivir aquí tiene más ventajas.', 'Em resumo, acho que morar aqui tem mais vantagens.'],
  ]),
  ...day('2027-02-05', [
    ['a ver', 'expressão', 'vamos ver; deixa eu ver', 'Ganha tempo para pensar.', '{A ver}… creo que la foto es de una boda.', 'Deixa eu ver… acho que a foto é de um casamento.'],
    ['o sea', 'conector', 'ou seja', 'Muito coloquial; reformula.', 'No me gusta el frío, {o sea}, prefiero el verano.', 'Não gosto do frio, ou seja, prefiro o verão.'],
    ['vale', 'interjeição', 'ok, combinado', 'Típico da Espanha.', '—¿Quedamos a las ocho? —{Vale}.', '—Vamos nos encontrar às oito? —Ok.'],
    ['pues', 'conector', 'pois, bom, então', 'Começa respostas com naturalidade.', '—¿Qué opinas? —{Pues} no sé, depende.', '—O que você acha? —Bom, não sei, depende.'],
    ['la verdad es que', 'expressão', 'a verdade é que, na verdade', 'Suaviza uma opinião.', '{La verdad es que} me encanta vivir aquí.', 'A verdade é que eu adoro morar aqui.'],
  ]),

  // ---------------- Semana 11 · Caráter, sentimentos e relações ----------------
  ...day('2027-02-08', [
    ['majo/a', 'adjetivo', 'simpático, gente boa', 'Muito usado na Espanha: ser majo.', 'Tu compañera de piso es muy {maja}.', 'Sua colega de apartamento é muito gente boa.'],
    ['borde', 'adjetivo', 'grosso, mal-educado', 'Coloquial na Espanha: ser borde.', 'El camarero fue muy {borde} con nosotros.', 'O garçom foi muito grosso com a gente.'],
    ['tacaño/a', 'adjetivo', 'pão-duro, mão de vaca', 'ser tacaño.', 'No seas {tacaño} y paga tú el café.', 'Não seja pão-duro e paga você o café.'],
    ['cabezota', 'adjetivo', 'teimoso, cabeça-dura', 'Igual para masculino e feminino.', 'Mi hermano es muy {cabezota}: nunca cambia de opinión.', 'Meu irmão é muito cabeça-dura: nunca muda de opinião.'],
    ['pesado/a', 'adjetivo', 'chato, inconveniente (pessoa)', 'ser pesado = ser chato, insistente.', '¡Qué {pesado} eres! Ya te he dicho que no.', 'Que chato você é! Já te disse que não.'],
  ]),
  ...day('2027-02-09', [
    ['estar harto/a de', 'expressão', 'estar farto de', 'harto de + sustantivo/infinitivo.', '{Estoy harta de} estudiar los domingos.', 'Estou farta de estudar aos domingos.'],
    ['estar agobiado/a', 'expressão', 'estar sobrecarregado, angustiado', 'Muito comum na Espanha.', '{Estoy agobiada} con tantos exámenes.', 'Estou sobrecarregada com tantas provas.'],
    ['estar ilusionado/a', 'expressão', 'estar animado, empolgado', 'Falso amigo: ilusión = entusiasmo.', '{Estoy muy ilusionada} con el viaje.', 'Estou muito empolgada com a viagem.', 'Falso amigo: "ilusionado" não é "iludido".'],
    ['estar de buen humor', 'expressão', 'estar de bom humor', 'de buen / mal humor.', 'Hoy el profe {está de buen humor}.', 'Hoje o professor está de bom humor.'],
    ['estar hecho/a polvo', 'expressão', 'estar acabado, exausto', 'Coloquial.', 'Después del viaje {estoy hecha polvo}.', 'Depois da viagem estou acabada.'],
  ]),
  ...day('2027-02-10', [
    ['echar de menos', 'expressão', 'sentir falta, ter saudade', 'Na Espanha: echar de menos (extrañar é mais latino).', '{Echo de menos} a mi familia.', 'Sinto falta da minha família.'],
    ['tener ganas de', 'expressão', 'ter vontade de, estar a fim de', 'tener ganas de + infinitivo.', '{Tengo ganas de} ir a la playa.', 'Estou com vontade de ir à praia.'],
    ['dar vergüenza', 'expressão', 'ter vergonha', 'Me da vergüenza + infinitivo (estrutura de gustar).', 'Me {da vergüenza} hablar en público.', 'Tenho vergonha de falar em público.'],
    ['ponerse nervioso/a', 'expressão', 'ficar nervoso', 'ponerse + adjetivo = mudança de estado.', 'Siempre me {pongo nerviosa} antes de un examen.', 'Sempre fico nervosa antes de uma prova.'],
    ['enfadarse', 'verbo', 'ficar bravo, zangar-se', 'enfadarse con alguien.', 'Mi madre se {enfadó} conmigo por no llamarla.', 'Minha mãe ficou brava comigo por não ligar para ela.', 'Falso amigo: "enfadar" não é "entediar" (aburrir).'],
  ]),
  ...day('2027-02-11', [
    ['la amistad', 'substantivo', 'a amizade', 'Feminino.', 'Nuestra {amistad} empezó en la universidad.', 'Nossa amizade começou na universidade.'],
    ['el carácter', 'substantivo', 'o temperamento, o jeito', 'tener buen/mal carácter.', 'Tiene muy buen {carácter}: nunca se enfada.', 'Ele tem um ótimo temperamento: nunca fica bravo.'],
    ['la confianza', 'substantivo', 'a confiança', 'tener confianza en alguien / en uno mismo.', 'Con ella tengo mucha {confianza}.', 'Com ela tenho muita intimidade.'],
    ['el apoyo', 'substantivo', 'o apoio', 'dar apoyo; apoyar.', 'Gracias por tu {apoyo} en estos meses.', 'Obrigada pelo seu apoio nestes meses.'],
    ['el cariño', 'substantivo', 'o carinho, o afeto', 'tener cariño a alguien; cariño = "querido".', 'Le tengo mucho {cariño} a mi abuela.', 'Tenho muito carinho pela minha avó.'],
  ]),
  ...day('2027-02-12', [
    ['llevarse bien/mal', 'expressão', 'dar-se bem/mal (com alguém)', 'llevarse bien con alguien.', 'Me {llevo muy bien} con mis compañeros.', 'Eu me dou muito bem com meus colegas.'],
    ['caer bien/mal', 'expressão', 'ir com a cara / não ir', 'Estrutura de gustar: me cae bien.', 'Tu primo me {cae} muy bien.', 'Gosto muito do seu primo.'],
    ['confiar en', 'verbo', 'confiar em', 'confiar EN alguien.', 'Puedes {confiar en} mí.', 'Você pode confiar em mim.'],
    ['discutir', 'verbo', 'brigar, discutir', 'Na Espanha "discutir" = brigar verbalmente.', 'Ayer {discutí} con mi novio por una tontería.', 'Ontem briguei com meu namorado por uma bobagem.'],
    ['hacer las paces', 'expressão', 'fazer as pazes', 'hacer las paces con alguien.', 'Al final {hicimos las paces}.', 'No fim fizemos as pazes.'],
  ]),

  // ---------------- Semana 12 · Compras, bancos e trâmites ----------------
  ...day('2027-02-15', [
    ['las rebajas', 'substantivo (plural)', 'as liquidações', 'estar de rebajas; las rebajas de enero.', 'Me compré el abrigo en las {rebajas}.', 'Comprei o casaco na liquidação.'],
    ['el probador', 'substantivo', 'o provador', '¿Dónde están los probadores?', 'Hay mucha cola en el {probador}.', 'Tem muita fila no provador.'],
    ['la talla', 'substantivo', 'o tamanho (roupa)', '¿Qué talla usas? (calçado: número).', '¿Tiene esta camisa en una {talla} más grande?', 'Tem esta camisa num tamanho maior?'],
    ['devolver', 'verbo (o→ue)', 'devolver, trocar', 'devolver un producto = pedir reembolso.', 'Quiero {devolver} estos pantalones.', 'Quero devolver estas calças.'],
    ['el tique', 'substantivo', 'o comprovante, o cupom fiscal', 'Também "el ticket".', 'Sin el {tique} no te devuelven el dinero.', 'Sem o comprovante não devolvem o dinheiro.'],
  ]),
  ...day('2027-02-16', [
    ['pagar en efectivo', 'expressão', 'pagar em dinheiro', 'en efectivo / con tarjeta.', '¿Puedo {pagar en efectivo}?', 'Posso pagar em dinheiro?'],
    ['el cajero (automático)', 'substantivo', 'o caixa eletrônico', 'sacar dinero del cajero.', 'Voy al {cajero} a sacar dinero.', 'Vou ao caixa eletrônico tirar dinheiro.'],
    ['la cuenta (bancaria)', 'substantivo', 'a conta (bancária)', 'abrir una cuenta; la cuenta, por favor (restaurante).', 'Necesito abrir una {cuenta} en un banco español.', 'Preciso abrir uma conta num banco espanhol.'],
    ['la comisión', 'substantivo', 'a taxa (bancária)', 'cobrar comisión.', 'Este banco no cobra {comisiones}.', 'Este banco não cobra taxas.'],
    ['sacar dinero', 'expressão', 'sacar/tirar dinheiro', 'sacar = tirar; también sacar una foto.', 'No he podido {sacar dinero}: la tarjeta no funciona.', 'Não consegui sacar dinheiro: o cartão não funciona.'],
  ]),
  ...day('2027-02-17', [
    ['el trámite', 'substantivo', 'o trâmite, a burocracia', 'hacer un trámite / los trámites.', 'Los {trámites} para el NIE son lentos.', 'Os trâmites para o NIE são lentos.'],
    ['la cita previa', 'substantivo', 'o agendamento', 'pedir cita previa (obrigatório em muitos órgãos).', 'Hay que pedir {cita previa} por internet.', 'É preciso agendar pela internet.'],
    ['empadronarse', 'verbo', 'registrar o endereço na prefeitura', 'el empadronamiento / el padrón.', 'Tienes que {empadronarte} en el ayuntamiento.', 'Você tem que registrar seu endereço na prefeitura.'],
    ['rellenar', 'verbo', 'preencher', 'rellenar un formulario / una solicitud.', '{Rellene} este formulario, por favor.', 'Preencha este formulário, por favor.'],
    ['el plazo', 'substantivo', 'o prazo', 'dentro del plazo; el plazo termina el…', 'El {plazo} de matrícula termina el viernes.', 'O prazo de matrícula termina na sexta.'],
  ]),
  ...day('2027-02-18', [
    ['el recibo', 'substantivo', 'a conta (luz, água); o recibo', 'el recibo de la luz.', 'Este mes el {recibo} de la luz ha sido altísimo.', 'Este mês a conta de luz veio altíssima.'],
    ['la factura', 'substantivo', 'a nota fiscal, a fatura', 'pedir factura.', '¿Me puede hacer una {factura}?', 'Pode me fazer uma nota fiscal?'],
    ['el alquiler', 'substantivo', 'o aluguel', 'pagar el alquiler; alquilar.', 'El {alquiler} sube cada año.', 'O aluguel sobe todo ano.'],
    ['la fianza', 'substantivo', 'o depósito caução', 'Normalmente uma ou duas mensalidades.', 'Pagué dos meses de {fianza}.', 'Paguei dois meses de caução.'],
    ['el casero / la casera', 'substantivo', 'o senhorio, o dono do apartamento', 'Coloquial para el propietario.', 'Tengo que llamar a la {casera} por la calefacción.', 'Tenho que ligar para a senhoria por causa do aquecimento.'],
  ]),
  ...day('2027-02-19', [
    ['hacer cola', 'expressão', 'fazer fila', 'la cola = a fila.', 'Tuvimos que {hacer cola} una hora.', 'Tivemos que fazer fila por uma hora.', 'Falso amigo: "cola" = fila (e também cauda); cola de pegar = pegamento.'],
    ['estar de oferta', 'expressão', 'estar em promoção', 'de oferta / en oferta.', 'Las fresas {están de oferta}.', 'Os morangos estão em promoção.'],
    ['salir caro/barato', 'expressão', 'sair caro/barato', 'Me salió muy barato.', 'Comer fuera todos los días {sale caro}.', 'Comer fora todo dia sai caro.'],
    ['ahorrar', 'verbo', 'economizar, poupar', 'ahorrar dinero / tiempo.', 'Estoy {ahorrando} para el viaje.', 'Estou economizando para a viagem.'],
    ['gastar', 'verbo', 'gastar', 'gastar dinero en algo.', '{Gasto} mucho en transporte.', 'Gasto muito com transporte.'],
  ]),

  // ---------------- Semana 13 · Saúde ----------------
  ...day('2027-02-22', [
    ['el centro de salud', 'substantivo', 'o posto de saúde', 'Atendimento público de bairro.', 'Pedí cita en el {centro de salud}.', 'Marquei consulta no posto de saúde.'],
    ['la receta', 'substantivo', 'a receita (médica e culinária)', 'con receta / sin receta.', 'Este medicamento solo se vende con {receta}.', 'Este remédio só é vendido com receita.'],
    ['el resfriado', 'substantivo', 'o resfriado', 'tener un resfriado; resfriarse.', 'Tengo un {resfriado} horrible.', 'Estou com um resfriado horrível.'],
    ['la gripe', 'substantivo', 'a gripe', 'tener (la) gripe.', 'Toda la oficina tiene la {gripe}.', 'O escritório inteiro está com gripe.'],
    ['la fiebre', 'substantivo', 'a febre', 'tener fiebre; tener unas décimas.', 'Si tienes {fiebre}, quédate en casa.', 'Se estiver com febre, fique em casa.'],
  ]),
  ...day('2027-02-23', [
    ['doler', 'verbo (o→ue)', 'doer', 'Estrutura de gustar: me duele(n).', 'Me {duelen} los pies de tanto andar.', 'Meus pés doem de tanto andar.', '✗ Yo duelo la cabeza → ✓ Me duele la cabeza.'],
    ['toser', 'verbo', 'tossir', 'la tos = a tosse.', 'No paro de {toser} por la noche.', 'Não paro de tossir à noite.'],
    ['marearse', 'verbo', 'ficar enjoado/tonto', 'el mareo; estar mareado.', 'Me {mareo} en el autobús.', 'Fico enjoada no ônibus.'],
    ['estar constipado/a', 'expressão', 'estar resfriado', 'Falso amigo clássico.', '{Estoy constipada}, tengo mocos y me duele la garganta.', 'Estou resfriada, com coriza e dor de garganta.', 'Falso amigo: "constipado" é resfriado, não prisão de ventre (estreñido).'],
    ['embarazada', 'adjetivo', 'grávida', 'estar embarazada.', 'Mi hermana está {embarazada} de cinco meses.', 'Minha irmã está grávida de cinco meses.', 'Falso amigo: envergonhada = avergonzada.'],
  ]),
  ...day('2027-02-24', [
    ['urgencias', 'substantivo (plural)', 'o pronto-socorro', 'ir a urgencias.', 'Anoche tuve que ir a {urgencias}.', 'Ontem à noite tive que ir ao pronto-socorro.'],
    ['el seguro médico', 'substantivo', 'o plano de saúde', 'tener seguro médico privado.', 'Mi {seguro médico} cubre el dentista.', 'Meu plano de saúde cobre o dentista.'],
    ['la pastilla', 'substantivo', 'o comprimido', 'tomarse una pastilla.', 'Tómate una {pastilla} cada ocho horas.', 'Tome um comprimido a cada oito horas.'],
    ['el jarabe', 'substantivo', 'o xarope', 'jarabe para la tos.', 'El médico me recetó un {jarabe}.', 'O médico me receitou um xarope.'],
    ['la farmacia de guardia', 'substantivo', 'a farmácia de plantão', 'Aberta à noite e em feriados.', 'A estas horas solo abre la {farmacia de guardia}.', 'A esta hora só abre a farmácia de plantão.'],
  ]),
  ...day('2027-02-25', [
    ['cuidarse', 'verbo', 'cuidar-se', '¡Cuídate! = se cuida!', 'Tienes que {cuidarte} más.', 'Você precisa se cuidar mais.'],
    ['recuperarse', 'verbo', 'recuperar-se', 'recuperarse de una enfermedad.', 'Espero que te {recuperes} pronto.', 'Espero que você se recupere logo.'],
    ['ponerse malo/a', 'expressão', 'ficar doente', 'Coloquial na Espanha.', 'Me {puse mala} justo el día del viaje.', 'Fiquei doente justo no dia da viagem.'],
    ['estar en forma', 'expressão', 'estar em forma', 'mantenerse en forma.', 'Voy al gimnasio para {estar en forma}.', 'Vou à academia para ficar em forma.'],
    ['el estrés', 'substantivo', 'o estresse', 'estar estresado/a.', 'El {estrés} me quita el sueño.', 'O estresse tira meu sono.'],
  ]),
  ...day('2027-02-26', [
    ['en cuanto', 'conector', 'assim que', 'Futuro → subjuntivo.', 'Te llamo {en cuanto} salga del médico.', 'Te ligo assim que sair do médico.'],
    ['hasta que', 'conector', 'até que', 'Futuro → subjuntivo.', 'No salgas {hasta que} te baje la fiebre.', 'Não saia até a febre baixar.'],
    ['antes de que', 'conector', 'antes que', 'Sempre subjuntivo.', 'Vamos a casa {antes de que} empiece a llover.', 'Vamos para casa antes que comece a chover.'],
    ['para que', 'conector', 'para que', 'Sujeito diferente → subjuntivo.', 'Te dejo mi teléfono {para que} me llames.', 'Te deixo meu telefone para você me ligar.'],
    ['mientras', 'conector', 'enquanto', 'mientras + indicativo (fato) / subjuntivo (futuro).', 'Lee {mientras} esperas.', 'Leia enquanto espera.'],
  ]),

  // ---------------- Semana 14 · Meio ambiente, cidade e sociedade ----------------
  ...day('2027-03-01', [
    ['el medio ambiente', 'substantivo', 'o meio ambiente', 'cuidar el medio ambiente.', 'Hay que proteger el {medio ambiente}.', 'É preciso proteger o meio ambiente.'],
    ['la contaminación', 'substantivo', 'a poluição', 'Falso amigo parcial: poluição = contaminación.', 'La {contaminación} en las ciudades es un problema grave.', 'A poluição nas cidades é um problema grave.', 'Em espanhol "polución" existe, mas o comum é "contaminación".'],
    ['reciclar', 'verbo', 'reciclar', 'el reciclaje.', 'En casa {reciclamos} el vidrio y el plástico.', 'Em casa reciclamos o vidro e o plástico.'],
    ['el contenedor', 'substantivo', 'a lixeira (de rua), o contêiner', 'contenedor amarillo (plástico), azul (papel), verde (vidrio).', 'Tira las botellas al {contenedor} verde.', 'Jogue as garrafas na lixeira verde.'],
    ['los residuos', 'substantivo (plural)', 'os resíduos, o lixo', 'reducir los residuos.', 'Tenemos que reducir los {residuos}.', 'Temos que reduzir os resíduos.'],
  ]),
  ...day('2027-03-02', [
    ['la ola de calor', 'substantivo', 'a onda de calor', 'Muito comum em Sevilha no verão.', 'Este verano hubo tres {olas de calor}.', 'Neste verão houve três ondas de calor.'],
    ['la sequía', 'substantivo', 'a seca', 'Problema típico da Andaluzia.', 'La {sequía} afecta a la agricultura.', 'A seca afeta a agricultura.'],
    ['el cambio climático', 'substantivo', 'a mudança climática', 'luchar contra el cambio climático.', 'El {cambio climático} es el mayor reto de nuestra época.', 'A mudança climática é o maior desafio da nossa época.'],
    ['ahorrar agua', 'expressão', 'economizar água', 'ahorrar agua / energía / luz.', 'Me ducho rápido para {ahorrar agua}.', 'Tomo banho rápido para economizar água.'],
    ['el consumo', 'substantivo', 'o consumo', 'reducir el consumo de…', 'Hay que reducir el {consumo} de plástico.', 'É preciso reduzir o consumo de plástico.'],
  ]),
  ...day('2027-03-03', [
    ['el ayuntamiento', 'substantivo', 'a prefeitura', 'el alcalde = o prefeito.', 'El {ayuntamiento} ha abierto un parque nuevo.', 'A prefeitura abriu um parque novo.'],
    ['los vecinos', 'substantivo (plural)', 'os vizinhos', 'la comunidad de vecinos = o condomínio.', 'Mis {vecinos} hacen mucho ruido por la noche.', 'Meus vizinhos fazem muito barulho à noite.'],
    ['el ruido', 'substantivo', 'o barulho', 'hacer ruido; ruidoso.', 'No soporto el {ruido} de las motos.', 'Não suporto o barulho das motos.'],
    ['la acera', 'substantivo', 'a calçada', 'Lado da rua para pedestres.', 'Las {aceras} de mi calle son muy estrechas.', 'As calçadas da minha rua são muito estreitas.'],
    ['peatonal', 'adjetivo', 'só para pedestres', 'una calle peatonal; el peatón.', 'El centro tiene muchas calles {peatonales}.', 'O centro tem muitas ruas só para pedestres.'],
  ]),
  ...day('2027-03-04', [
    ['la vivienda', 'substantivo', 'a moradia, a habitação', 'el problema de la vivienda.', 'El precio de la {vivienda} no para de subir.', 'O preço da moradia não para de subir.'],
    ['la manifestación', 'substantivo', 'a passeata, o protesto', 'ir a una manifestación.', 'Hubo una {manifestación} por la sanidad pública.', 'Houve uma passeata pela saúde pública.'],
    ['la huelga', 'substantivo', 'a greve', 'estar en huelga; hacer huelga.', 'Mañana hay {huelga} de metro.', 'Amanhã tem greve de metrô.'],
    ['la desigualdad', 'substantivo', 'a desigualdade', 'desigualdad social.', 'La {desigualdad} ha aumentado en los últimos años.', 'A desigualdade aumentou nos últimos anos.'],
    ['el voluntariado', 'substantivo', 'o voluntariado', 'hacer voluntariado; un/a voluntario/a.', 'Hago {voluntariado} en un comedor social.', 'Faço voluntariado num restaurante popular.'],
  ]),
  ...day('2027-03-05', [
    ['aunque', 'conector', 'embora, mesmo que', 'Indicativo (fato) × subjuntivo (hipótese).', '{Aunque} llueva, iremos a la manifestación.', 'Mesmo que chova, iremos ao protesto.'],
    ['a pesar de', 'conector', 'apesar de', '+ infinitivo ou substantivo.', '{A pesar del} frío, había mucha gente.', 'Apesar do frio, havia muita gente.'],
    ['me preocupa que', 'expressão', 'me preocupa que', '+ subjuntivo.', '{Me preocupa que} no llueva este invierno.', 'Me preocupa que não chova neste inverno.'],
    ['es una pena que', 'expressão', 'é uma pena que', '+ subjuntivo.', '{Es una pena que} cierren el cine del barrio.', 'É uma pena que fechem o cinema do bairro.'],
    ['está claro que', 'expressão', 'está claro que', '+ indicativo.', '{Está claro que} hay que hacer algo.', 'Está claro que é preciso fazer algo.'],
  ]),

  // ---------------- Semana 15 · Moradia e casa ----------------
  ...day('2027-03-08', [
    ['compartir piso', 'expressão', 'dividir apartamento', 'el compañero de piso.', 'Comparto {piso} con dos estudiantes italianas.', 'Divido apartamento com duas estudantes italianas.', 'Na Espanha "piso" = apartamento; "apartamento" costuma ser pequeno.'],
    ['el ascensor', 'substantivo', 'o elevador', 'Falso amigo leve.', 'El edificio no tiene {ascensor}.', 'O prédio não tem elevador.'],
    ['amueblado/a', 'adjetivo', 'mobiliado', 'piso amueblado / sin amueblar.', 'Busco un piso {amueblado}.', 'Procuro um apartamento mobiliado.'],
    ['luminoso/a', 'adjetivo', 'iluminado, com muita luz', 'Muito usado em anúncios.', 'El salón es muy {luminoso}.', 'A sala é muito iluminada.'],
    ['la azotea', 'substantivo', 'a cobertura/terraço no telhado', 'Comum nos prédios de Sevilha.', 'Tendemos la ropa en la {azotea}.', 'Estendemos a roupa no terraço do prédio.'],
  ]),
  ...day('2027-03-09', [
    ['la calefacción', 'substantivo', 'o aquecimento', 'poner/encender la calefacción.', 'La {calefacción} no funciona desde el lunes.', 'O aquecimento não funciona desde segunda.'],
    ['el enchufe', 'substantivo', 'a tomada', 'enchufar = ligar na tomada.', 'No hay ningún {enchufe} cerca de la cama.', 'Não há nenhuma tomada perto da cama.'],
    ['el grifo', 'substantivo', 'a torneira', 'abrir/cerrar el grifo; agua del grifo.', 'El {grifo} de la cocina gotea.', 'A torneira da cozinha está pingando.'],
    ['la bombilla', 'substantivo', 'a lâmpada', 'cambiar una bombilla.', 'Se ha fundido la {bombilla} del baño.', 'Queimou a lâmpada do banheiro.'],
    ['estropearse', 'verbo', 'quebrar, estragar', 'Para aparelhos: se ha estropeado la lavadora.', 'Se ha {estropeado} la lavadora otra vez.', 'A máquina de lavar quebrou de novo.'],
  ]),
  ...day('2027-03-10', [
    ['la mudanza', 'substantivo', 'a mudança (de casa)', 'hacer la mudanza.', 'La {mudanza} fue un caos.', 'A mudança foi um caos.'],
    ['mudarse', 'verbo', 'mudar-se', 'mudarse de casa / a otra ciudad.', 'Nos {mudamos} a Triana el mes pasado.', 'Nós nos mudamos para Triana no mês passado.'],
    ['alquilar', 'verbo', 'alugar', 'se alquila = aluga-se.', 'Queremos {alquilar} un piso más grande.', 'Queremos alugar um apartamento maior.'],
    ['el inquilino / la inquilina', 'substantivo', 'o inquilino', 'Quem aluga.', 'Los {inquilinos} anteriores dejaron el piso sucio.', 'Os inquilinos anteriores deixaram o apartamento sujo.'],
    ['el contrato', 'substantivo', 'o contrato', 'firmar un contrato de alquiler.', 'Mañana firmamos el {contrato}.', 'Amanhã assinamos o contrato.'],
  ]),
  ...day('2027-03-11', [
    ['las tareas domésticas', 'substantivo (plural)', 'as tarefas de casa', 'repartir las tareas.', 'En casa nos repartimos las {tareas domésticas}.', 'Em casa dividimos as tarefas.'],
    ['fregar', 'verbo (e→ie)', 'lavar (louça), passar pano', 'fregar los platos / el suelo.', 'Hoy te toca {fregar} los platos.', 'Hoje é sua vez de lavar a louça.'],
    ['barrer', 'verbo', 'varrer', 'barrer el suelo.', 'Tengo que {barrer} la terraza.', 'Tenho que varrer o terraço.'],
    ['poner la lavadora', 'expressão', 'ligar/colocar a máquina de lavar', 'poner el lavavajillas.', '¿Puedes {poner la lavadora}?', 'Você pode colocar a máquina para lavar?'],
    ['tender la ropa', 'expressão', 'estender a roupa', 'el tendedero = o varal.', 'Voy a {tender la ropa} antes de que llueva.', 'Vou estender a roupa antes que chova.'],
  ]),
  ...day('2027-03-12', [
    ['lo que', 'relativo', 'o que', '"O que" sem antecedente.', '{Lo que} más me gusta de mi piso es la luz.', 'O que mais gosto no meu apartamento é a luz.'],
    ['donde', 'relativo', 'onde', 'Lugar.', 'Este es el barrio {donde} vivía antes.', 'Este é o bairro onde eu morava antes.'],
    ['el que / la que', 'relativo', 'o que, aquele que', 'Depois de preposição.', 'La chica con {la que} vivo es muy maja.', 'A garota com quem moro é muito gente boa.'],
    ['quien', 'relativo', 'quem', 'Pessoas, depois de preposição.', 'Él es el chico de {quien} te hablé.', 'Ele é o rapaz de quem te falei.'],
    ['cuyo/a', 'relativo', 'cujo/a', 'Formal; concorda com o que vem depois.', 'Es un edificio {cuya} fachada es del siglo XVIII.', 'É um prédio cuja fachada é do século XVIII.'],
  ]),

  // ---------------- Semana 16 · Mídia, notícias e tecnologia ----------------
  ...day('2027-03-15', [
    ['el titular', 'substantivo', 'a manchete', 'leer los titulares.', 'Solo leo los {titulares} por la mañana.', 'De manhã só leio as manchetes.'],
    ['la prensa', 'substantivo', 'a imprensa', 'la prensa escrita / digital.', 'Lo dijo en una rueda de {prensa}.', 'Ele disse isso numa coletiva de imprensa.'],
    ['la cadena', 'substantivo', 'o canal (TV); a rede (de lojas)', 'una cadena de televisión.', '¿En qué {cadena} ponen el partido?', 'Em que canal vai passar o jogo?'],
    ['el telediario', 'substantivo', 'o telejornal', 'Típico da Espanha.', 'Lo vi en el {telediario} de las nueve.', 'Vi no telejornal das nove.'],
    ['la noticia', 'substantivo', 'a notícia', 'dar una noticia; una buena noticia.', 'Tengo una {noticia} que darte.', 'Tenho uma notícia para te dar.'],
  ]),
  ...day('2027-03-16', [
    ['el enlace', 'substantivo', 'o link', 'mandar el enlace; también "link".', 'Te mando el {enlace} por WhatsApp.', 'Te mando o link pelo WhatsApp.'],
    ['descargar', 'verbo', 'baixar (download)', 'descargar una aplicación.', 'Tienes que {descargar} la aplicación del banco.', 'Você tem que baixar o aplicativo do banco.'],
    ['la contraseña', 'substantivo', 'a senha', 'olvidar la contraseña.', 'He olvidado la {contraseña} del correo.', 'Esqueci a senha do e-mail.'],
    ['el ordenador', 'substantivo', 'o computador', 'Na Espanha: ordenador (latino: computadora).', 'Mi {ordenador} va muy lento.', 'Meu computador está muito lento.'],
    ['el móvil', 'substantivo', 'o celular', 'Na Espanha: móvil.', 'Me he dejado el {móvil} en casa.', 'Esqueci o celular em casa.'],
  ]),
  ...day('2027-03-17', [
    ['contar', 'verbo (o→ue)', 'contar (relatar)', 'Estilo indireto: me contó que…', 'Me {contó} que se iba a vivir a Londres.', 'Ela me contou que ia morar em Londres.'],
    ['comentar', 'verbo', 'comentar, mencionar', 'Me comentó que…', 'Ana me {comentó} que estaba buscando piso.', 'Ana me comentou que estava procurando apartamento.'],
    ['asegurar', 'verbo', 'garantir, afirmar', 'Me aseguró que vendría.', 'El técnico me {aseguró} que lo arreglaría ese día.', 'O técnico me garantiu que consertaria naquele dia.'],
    ['preguntar si', 'expressão', 'perguntar se', 'Perguntas sim/não no indireto.', 'Me {preguntó si} quería ir al cine.', 'Ele me perguntou se eu queria ir ao cinema.'],
    ['pedir que', 'expressão', 'pedir que', '+ subjuntivo.', 'Mi jefa me {pidió que} llegara antes.', 'Minha chefe me pediu que chegasse mais cedo.', 'Pedir = pedir algo; preguntar = fazer pergunta.'],
  ]),
  ...day('2027-03-18', [
    ['según', 'preposição', 'segundo, de acordo com', 'según + fonte.', '{Según} el periódico, mañana habrá huelga.', 'Segundo o jornal, amanhã haverá greve.'],
    ['al parecer', 'expressão', 'pelo visto, ao que parece', 'Informação não confirmada.', '{Al parecer}, van a subir el precio del metro.', 'Pelo visto, vão aumentar o preço do metrô.'],
    ['por lo visto', 'expressão', 'pelo visto', 'Coloquial.', '{Por lo visto}, la profesora está enferma.', 'Pelo visto, a professora está doente.'],
    ['la encuesta', 'substantivo', 'a pesquisa (de opinião)', 'hacer una encuesta.', 'Según una {encuesta}, el 60% prefiere teletrabajar.', 'Segundo uma pesquisa, 60% preferem trabalhar de casa.'],
    ['el dato', 'substantivo', 'o dado, a informação', 'los datos personales.', 'Estos {datos} son muy preocupantes.', 'Estes dados são muito preocupantes.'],
  ]),
  ...day('2027-03-19', [
    ['la publicidad', 'substantivo', 'a publicidade, a propaganda', 'hay demasiada publicidad.', 'En la tele hay demasiada {publicidad}.', 'Na TV há propaganda demais.'],
    ['el anuncio', 'substantivo', 'o anúncio, o comercial', 'poner un anuncio.', 'Vi un {anuncio} de un piso en Idealista.', 'Vi um anúncio de um apartamento no Idealista.'],
    ['la serie', 'substantivo', 'a série', 'ver una serie; un capítulo.', 'Estoy viendo una {serie} española buenísima.', 'Estou vendo uma série espanhola ótima.'],
    ['el usuario / la usuaria', 'substantivo', 'o usuário', 'los usuarios de una red social.', 'La app tiene millones de {usuarios}.', 'O app tem milhões de usuários.'],
    ['estar enganchado/a', 'expressão', 'estar viciado (em algo)', 'Coloquial.', '{Estoy enganchada} a esta serie.', 'Estou viciada nesta série.'],
  ]),

  // ---------------- Semana 17 · Lazer, cultura e educação ----------------
  ...day('2027-03-22', [
    ['la entrada', 'substantivo', 'o ingresso; a entrada', 'sacar/comprar entradas.', 'Ya tengo las {entradas} para el concierto.', 'Já tenho os ingressos para o show.'],
    ['la taquilla', 'substantivo', 'a bilheteria', 'comprar en taquilla.', 'Compramos las entradas en la {taquilla}.', 'Compramos os ingressos na bilheteria.'],
    ['el estreno', 'substantivo', 'a estreia', 'estrenar una película.', 'El {estreno} de la película es el viernes.', 'A estreia do filme é na sexta.'],
    ['la exposición', 'substantivo', 'a exposição', 'ir a ver una exposición.', 'Hay una {exposición} de Murillo en el Museo de Bellas Artes.', 'Há uma exposição de Murillo no Museu de Belas Artes.'],
    ['el espectáculo', 'substantivo', 'o espetáculo', 'un espectáculo de flamenco.', 'Fuimos a un {espectáculo} de flamenco en Triana.', 'Fomos a um espetáculo de flamenco em Triana.'],
  ]),
  ...day('2027-03-23', [
    ['la asignatura', 'substantivo', 'a matéria, a disciplina', 'aprobar/suspender una asignatura.', 'Este cuatrimestre tengo cinco {asignaturas}.', 'Neste quadrimestre tenho cinco matérias.'],
    ['la nota', 'substantivo', 'a nota', 'sacar buena nota.', 'Saqué muy buena {nota} en el examen escrito.', 'Tirei uma nota muito boa na prova escrita.'],
    ['aprobar', 'verbo (o→ue)', 'passar (numa prova)', 'aprobar un examen.', 'Espero {aprobar} el B1 a la primera.', 'Espero passar no B1 de primeira.', 'Não é "aprovar" no sentido de concordar com algo (também existe, mas na escola = passar).'],
    ['suspender', 'verbo', 'reprovar, ficar de recuperação', 'suspender un examen = não passar.', 'Mi hermano {suspendió} matemáticas.', 'Meu irmão reprovou em matemática.', 'Falso amigo: "suspender" na escola = reprovar.'],
    ['la matrícula', 'substantivo', 'a matrícula', 'hacer la matrícula; matricularse.', 'El plazo de {matrícula} acaba mañana.', 'O prazo de matrícula acaba amanhã.'],
  ]),
  ...day('2027-03-24', [
    ['la beca', 'substantivo', 'a bolsa de estudos', 'pedir/conseguir una beca.', 'Me han concedido una {beca} para el máster.', 'Me concederam uma bolsa para o mestrado.'],
    ['la carrera', 'substantivo', 'a faculdade, o curso superior', 'estudiar una carrera; hacer la carrera de…', 'Terminé la {carrera} de Biología en 2023.', 'Terminei a faculdade de Biologia em 2023.', '"Carrera" também é corrida e carreira profissional.'],
    ['el título', 'substantivo', 'o diploma, o título', 'sacarse el título.', 'Necesito homologar mi {título} en España.', 'Preciso validar meu diploma na Espanha.'],
    ['la formación', 'substantivo', 'a formação, a capacitação', 'formación profesional (FP).', 'La empresa ofrece {formación} a sus empleados.', 'A empresa oferece capacitação aos funcionários.'],
    ['licenciarse', 'verbo', 'formar-se (na faculdade)', 'licenciarse en Derecho.', 'Me {licencié} en Farmacia en Brasil.', 'Me formei em Farmácia no Brasil.'],
  ]),
  ...day('2027-03-25', [
    ['si tuviera', 'expressão', 'se eu tivesse', 'Condicional irreal.', '{Si tuviera} más tiempo, aprendería italiano.', 'Se eu tivesse mais tempo, aprenderia italiano.'],
    ['ojalá', 'interjeição', 'tomara, oxalá', '+ subjuntivo (presente: possível; imperfecto: difícil).', '{Ojalá} pudiera quedarme aquí para siempre.', 'Tomara que eu pudesse ficar aqui para sempre.'],
    ['me gustaría que', 'expressão', 'eu gostaria que', '+ imperfecto de subjuntivo.', '{Me gustaría que} vinieras a verme a Sevilla.', 'Eu gostaria que você viesse me ver em Sevilha.'],
    ['yo que tú', 'expressão', 'se eu fosse você', '+ condicional.', '{Yo que tú}, aceptaría el trabajo.', 'Se eu fosse você, aceitaria o trabalho.'],
    ['en tu lugar', 'expressão', 'no seu lugar', '+ condicional.', '{En tu lugar}, hablaría con la casera.', 'No seu lugar, eu falaria com a senhoria.'],
  ]),
  ...day('2027-03-26', [
    ['quedar (con)', 'verbo', 'combinar de se encontrar', 'quedar con alguien; ¿quedamos?', 'He {quedado} con Lucía para tomar algo.', 'Combinei com a Lúcia de tomar alguma coisa.'],
    ['tomar algo', 'expressão', 'tomar alguma coisa, sair para beber', 'Muito comum: ¿vamos a tomar algo?', '¿Vamos a {tomar algo} después de clase?', 'Vamos tomar alguma coisa depois da aula?'],
    ['apetecer', 'verbo', 'estar com vontade, apetecer', 'Estrutura de gustar: me apetece.', 'Hoy no me {apetece} salir.', 'Hoje não estou a fim de sair.'],
    ['el plan', 'substantivo', 'o plano, o programa', '¿Qué plan tienes? ¡Buen plan!', '¿Tienes algún {plan} para el fin de semana?', 'Você tem algum programa para o fim de semana?'],
    ['hacer turismo', 'expressão', 'fazer turismo', 'hacer turismo por Andalucía.', 'En Semana Santa queremos {hacer turismo} por el norte.', 'Na Semana Santa queremos fazer turismo pelo norte.'],
  ]),
]
