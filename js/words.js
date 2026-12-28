// Vocabulary: built-in European Portuguese word bank + helpers (grading, distractors).
// Format: "topic|portuguese|english|example sentence|example English"
// Nouns carry their definite article so the gender is learned with the word.
import { hash } from "./sentences.js";
import { stripAccents, VERBS } from "./verbs.js";

export const TOPICS = {
  casa: "Casa · Home",
  comida: "Comida · Food",
  cafe: "Café & restaurante",
  cidade: "Cidade · City",
  viagem: "Viagens · Travel",
  trabalho: "Trabalho & papéis",
  saude: "Saúde · Health",
  natureza: "Tempo & natureza",
  mar: "Praia & surf",
  pessoas: "Família & pessoas",
  compras: "Compras · Shopping",
  adjetivos: "Sentimentos",
  quando: "Quando? · Time",
  conectores: "Conectores",
  verbos: "Verbos",
  falsos: "Falsos amigos",
  mine: "Mine",
};

const RAW = `
casa|o frigorífico|fridge|O leite está no frigorífico.|The milk is in the fridge.
casa|o fogão|stove, cooker|Deixei a panela no fogão.|I left the pot on the stove.
casa|o forno|oven|O bolo está no forno há meia hora.|The cake has been in the oven for half an hour.
casa|o micro-ondas|microwave|Aquece a sopa no micro-ondas.|Heat the soup in the microwave.
casa|a máquina de lavar a loiça|dishwasher|A máquina de lavar a loiça está avariada.|The dishwasher is broken.
casa|a máquina de lavar a roupa|washing machine|Ainda tenho roupa na máquina de lavar a roupa.|I still have clothes in the washing machine.
casa|o esquentador|gas water heater|O esquentador não acende e não há água quente.|The water heater won't light and there's no hot water.
casa|o estore|roller blind|Baixa o estore, que está muito sol.|Lower the blind, it's very sunny.
casa|a casa de banho|bathroom|A casa de banho fica ao fundo do corredor.|The bathroom is at the end of the corridor.
casa|o corredor|corridor, hallway|Deixa os sapatos no corredor.|Leave your shoes in the hallway.
casa|a varanda|balcony|No verão jantamos na varanda.|In summer we have dinner on the balcony.
casa|o quarto|bedroom|O apartamento tem dois quartos.|The flat has two bedrooms.
casa|a sala|living room|Estamos na sala a ver televisão.|We're in the living room watching TV.
casa|a cozinha|kitchen|A cozinha é pequena mas tem muita luz.|The kitchen is small but has lots of light.
casa|o sótão|attic|Guardamos as malas no sótão.|We keep the suitcases in the attic.
casa|a cave|basement, cellar|Há uma garrafeira na cave.|There's a wine store in the basement.
casa|a chave|key|Esqueci-me da chave dentro de casa.|I left the key inside the house.
casa|a fechadura|lock|Temos de mudar a fechadura.|We have to change the lock.
casa|o senhorio|landlord|O senhorio vem amanhã ver a humidade.|The landlord is coming tomorrow to look at the damp.
casa|a renda|rent|A renda paga-se até ao dia oito.|The rent is paid by the 8th.
casa|o condomínio|building service charge|O condomínio subiu este ano.|The building charge went up this year.
casa|a vizinha|neighbour (woman)|A vizinha de cima tem um cão muito barulhento.|The upstairs neighbour has a very noisy dog.
casa|a mudança|house move|A mudança é no sábado.|The move is on Saturday.
casa|o lixo|rubbish, trash|Podes levar o lixo quando saíres?|Can you take the rubbish out when you leave?
casa|o caixote do lixo|bin|O caixote do lixo está cheio.|The bin is full.
casa|a gaveta|drawer|As facas estão na primeira gaveta.|The knives are in the first drawer.
casa|o armário|cupboard, wardrobe|Os copos estão no armário de cima.|The glasses are in the top cupboard.
casa|o lençol|bed sheet|Tenho de mudar os lençóis.|I need to change the sheets.
casa|a almofada|pillow, cushion|Esta almofada é demasiado alta.|This pillow is too high.
casa|o candeeiro|lamp|Acende o candeeiro, está escuro.|Turn on the lamp, it's dark.
casa|a tomada|power socket|Não há nenhuma tomada perto da cama.|There's no socket near the bed.
comida|o pequeno-almoço|breakfast|Ao pequeno-almoço só bebo café.|At breakfast I only drink coffee.
comida|o lanche|afternoon snack|Os miúdos comem fruta ao lanche.|The kids eat fruit for their afternoon snack.
comida|o pão|bread|Vou à padaria buscar pão.|I'm going to the bakery to get bread.
comida|o fiambre|ham (cooked)|Uma sandes de fiambre, por favor.|A ham sandwich, please.
comida|o queijo|cheese|O queijo da Serra é muito cremoso.|Serra cheese is very creamy.
comida|a manteiga|butter|Pões manteiga na torrada?|Do you put butter on your toast?
comida|o ananás|pineapple|O ananás dos Açores é muito doce.|Pineapple from the Azores is very sweet.
comida|o morango|strawberry|Os morangos estão baratos esta semana.|Strawberries are cheap this week.
comida|o pêssego|peach|Este pêssego ainda está duro.|This peach is still hard.
comida|a cebola|onion|Corta a cebola muito fininha.|Cut the onion very thin.
comida|o alho|garlic|Leva dois dentes de alho.|It takes two cloves of garlic.
comida|os legumes|vegetables|Compro os legumes no mercado.|I buy vegetables at the market.
comida|o frango|chicken|Hoje há frango assado.|Today there's roast chicken.
comida|o bacalhau|salt cod|Dizem que há mil receitas de bacalhau.|They say there are a thousand salt cod recipes.
comida|a sardinha|sardine|Em junho comem-se sardinhas assadas.|In June people eat grilled sardines.
comida|o polvo|octopus|O polvo à lagareiro é o meu prato preferido.|Octopus "à lagareiro" is my favourite dish.
comida|o arroz|rice|O arroz de marisco leva muito tempo.|Seafood rice takes a long time.
comida|o azeite|olive oil|Rega o peixe com azeite.|Drizzle the fish with olive oil.
comida|a pimenta|pepper (spice)|Tem sal e pimenta suficientes?|Does it have enough salt and pepper?
comida|as natas|cream|Esta receita leva natas.|This recipe uses cream.
comida|o sumo|juice|Um sumo de laranja natural, por favor.|A fresh orange juice, please.
comida|os ovos|eggs|Compra uma dúzia de ovos.|Buy a dozen eggs.
comida|a sobremesa|dessert|Para sobremesa temos arroz doce.|For dessert we have rice pudding.
comida|a panela|pot, saucepan|A sopa está na panela.|The soup is in the pot.
comida|a frigideira|frying pan|Aquece o azeite na frigideira.|Heat the oil in the frying pan.
comida|o talho|butcher's shop|O talho fecha à hora de almoço.|The butcher's closes at lunchtime.
comida|a padaria|bakery|A padaria abre às sete.|The bakery opens at seven.
cafe|a bica|espresso (Lisbon)|Uma bica e um copo de água, se faz favor.|An espresso and a glass of water, please.
cafe|o galão|milky coffee in a glass|De manhã bebo sempre um galão.|In the morning I always have a galão.
cafe|a meia de leite|large white coffee (in a cup)|Uma meia de leite escura, por favor.|A strong white coffee, please.
cafe|o abatanado|long black coffee|Prefiro um abatanado a uma bica.|I prefer a long black to an espresso.
cafe|a pastelaria|pastry shop, café|Há uma pastelaria ótima ao virar da esquina.|There's a great pastry shop round the corner.
cafe|o pastel de nata|custard tart|Os pastéis de nata ainda estão quentes.|The custard tarts are still warm.
cafe|a torrada|thick buttered toast|Uma torrada e um galão, por favor.|A toast and a galão, please.
cafe|a tosta mista|ham and cheese toastie|Vou pedir uma tosta mista.|I'm going to order a ham and cheese toastie.
cafe|o prego|steak sandwich|Um prego no pão com mostarda.|A steak sandwich with mustard.
cafe|a bifana|pork steak sandwich|As bifanas daqui são famosas.|The bifanas here are famous.
cafe|a ementa|menu|Pode trazer a ementa?|Could you bring the menu?
cafe|o prato do dia|dish of the day|Qual é o prato do dia?|What's the dish of the day?
cafe|o empregado de mesa|waiter|O empregado de mesa já vem.|The waiter is coming.
cafe|a conta|the bill|A conta, por favor.|The bill, please.
cafe|a gorjeta|tip|Deixámos uma gorjeta de dois euros.|We left a two-euro tip.
cafe|o couvert|bread and starters (charged)|Não toquei no couvert, por isso não o pago.|I didn't touch the starters, so I'm not paying for them.
cafe|a esplanada|outdoor café terrace|Vamos sentar-nos na esplanada.|Let's sit on the terrace.
cafe|a imperial|small draught beer (Lisbon)|Duas imperiais, por favor.|Two small beers, please.
cafe|o vinho da casa|house wine|O vinho da casa é muito bom.|The house wine is very good.
cafe|a chávena|cup|Uma chávena de chá, por favor.|A cup of tea, please.
cafe|a colher|spoon|Falta-me uma colher.|I'm missing a spoon.
cafe|o garfo|fork|Este garfo está sujo.|This fork is dirty.
cafe|a faca|knife|Pode trazer outra faca?|Could you bring another knife?
cafe|o guardanapo|napkin|Passas-me um guardanapo?|Can you pass me a napkin?
cafe|bem passado|well done (meat)|Quero o bife bem passado.|I want the steak well done.
cafe|mal passado|rare (meat)|Ele gosta da carne mal passada.|He likes his meat rare.
cidade|o autocarro|bus|O autocarro está atrasado outra vez.|The bus is late again.
cidade|o comboio|train|Vou de comboio para Cascais.|I'm going to Cascais by train.
cidade|o elétrico|tram|O elétrico 28 está sempre cheio.|Tram 28 is always full.
cidade|a paragem|bus stop|A paragem fica em frente à farmácia.|The bus stop is opposite the pharmacy.
cidade|a estação|station|Encontramo-nos na estação do Cais do Sodré.|Let's meet at Cais do Sodré station.
cidade|o passe|monthly travel pass|Já carregaste o passe?|Have you topped up your pass?
cidade|a passadeira|zebra crossing|Atravessa na passadeira.|Cross at the zebra crossing.
cidade|o peão|pedestrian|Os carros têm de parar para os peões.|Cars have to stop for pedestrians.
cidade|o passeio|pavement; a walk|Há um carro estacionado no passeio.|There's a car parked on the pavement.
cidade|o semáforo|traffic light|Vira à direita no segundo semáforo.|Turn right at the second traffic light.
cidade|a rotunda|roundabout|Na rotunda, apanha a terceira saída.|At the roundabout, take the third exit.
cidade|a portagem|motorway toll|A portagem até ao Porto é cara.|The toll to Porto is expensive.
cidade|o estacionamento|parking|Aqui não há estacionamento.|There's no parking here.
cidade|o trânsito|traffic|Às seis há muito trânsito na ponte.|At six there's a lot of traffic on the bridge.
cidade|a esquina|street corner|A loja fica na esquina.|The shop is on the corner.
cidade|a câmara municipal|town hall, council|Tenho de ir à câmara municipal.|I have to go to the town hall.
cidade|os correios|post office|Os correios fecham às seis.|The post office closes at six.
cidade|o bairro|neighbourhood|Moro num bairro muito calmo.|I live in a very quiet neighbourhood.
cidade|a calçada|cobbled pavement|A calçada fica escorregadia com a chuva.|The cobbles get slippery in the rain.
cidade|o miradouro|viewpoint|Vimos o pôr do sol no miradouro.|We watched the sunset from the viewpoint.
cidade|apanhar o autocarro|to catch the bus|Apanho o autocarro às oito.|I catch the bus at eight.
cidade|em frente|straight ahead|Siga sempre em frente.|Keep going straight ahead.
cidade|ao pé de|next to, near|Moro ao pé do mercado.|I live near the market.
viagem|as férias|holidays|Vamos de férias em agosto.|We're going on holiday in August.
viagem|a mala|suitcase|A minha mala não chegou.|My suitcase didn't arrive.
viagem|a bagagem de mão|carry-on luggage|Só levo bagagem de mão.|I'm only taking carry-on luggage.
viagem|o voo|flight|O voo para Funchal foi cancelado.|The flight to Funchal was cancelled.
viagem|o atraso|delay|O comboio tem vinte minutos de atraso.|The train is twenty minutes late.
viagem|o cartão de embarque|boarding pass|Tens o cartão de embarque no telemóvel?|Do you have the boarding pass on your phone?
viagem|a partida|departure|A partida é às seis da manhã.|Departure is at six in the morning.
viagem|a chegada|arrival|A chegada está prevista para as dez.|Arrival is scheduled for ten.
viagem|a reserva|booking, reservation|Tenho uma reserva em nome de Fujiwara.|I have a booking under the name Fujiwara.
viagem|o alojamento|accommodation|O alojamento inclui pequeno-almoço.|The accommodation includes breakfast.
viagem|a pousada|historic hotel, inn|Ficámos numa pousada num castelo.|We stayed at a pousada in a castle.
viagem|o passaporte|passport|O meu passaporte caduca este ano.|My passport expires this year.
viagem|a fronteira|border|Passámos a fronteira em Badajoz.|We crossed the border at Badajoz.
viagem|a fila|queue|A fila do controlo de segurança era enorme.|The security queue was huge.
viagem|o aluguer de carros|car hire|O aluguer de carros fica no piso zero.|Car hire is on the ground floor.
viagem|ida e volta|return (ticket)|Um bilhete de ida e volta para Coimbra.|A return ticket to Coimbra.
viagem|o bilhete|ticket|Comprei os bilhetes online.|I bought the tickets online.
viagem|o fuso horário|time zone|O Japão tem um fuso horário muito diferente.|Japan has a very different time zone.
viagem|o destino|destination|Qual é o destino final?|What's the final destination?
viagem|fazer as malas|to pack|Ainda não fiz as malas.|I haven't packed yet.
viagem|perder o voo|to miss the flight|Quase perdemos o voo.|We almost missed the flight.
trabalho|a reunião|meeting|Tenho uma reunião às três.|I have a meeting at three.
trabalho|o prazo|deadline|O prazo acaba na sexta-feira.|The deadline is on Friday.
trabalho|o chefe|boss|O meu chefe está de férias.|My boss is on holiday.
trabalho|o colega|colleague|Vou almoçar com um colega.|I'm having lunch with a colleague.
trabalho|a empresa|company|A empresa tem escritórios em Lisboa.|The company has offices in Lisbon.
trabalho|o ordenado|salary, wages|O ordenado cai no fim do mês.|The salary comes in at the end of the month.
trabalho|o contrato|contract|Ainda não assinei o contrato.|I haven't signed the contract yet.
trabalho|a fatura|invoice, receipt with tax no.|Quer fatura com contribuinte?|Do you want a receipt with your tax number?
trabalho|o recibo|receipt|Guarde o recibo.|Keep the receipt.
trabalho|o NIF|tax number|Para abrir conta precisa do NIF.|To open an account you need a tax number.
trabalho|as Finanças|tax office|Tenho de ir às Finanças.|I have to go to the tax office.
trabalho|a Segurança Social|social security|Já estás inscrito na Segurança Social?|Are you registered with social security?
trabalho|o Cartão de Cidadão|citizen ID card|Pode mostrar o Cartão de Cidadão?|Can you show your ID card?
trabalho|a morada|address|Qual é a sua morada?|What's your address?
trabalho|o formulário|form|Preencha este formulário, por favor.|Please fill in this form.
trabalho|a assinatura|signature; subscription|Falta a sua assinatura aqui.|Your signature is missing here.
trabalho|a marcação|appointment, booking|Só atendem com marcação.|They only see people by appointment.
trabalho|a senha|queue ticket; password|Tire uma senha e espere.|Take a ticket and wait.
trabalho|o balcão|counter, service desk|Dirija-se ao balcão três.|Go to counter three.
trabalho|a reforma|retirement, pension|O meu pai já está na reforma.|My father is already retired.
trabalho|o horário|timetable, opening hours|Qual é o horário da loja?|What are the shop's opening hours?
trabalho|o portátil|laptop|Deixei o portátil no escritório.|I left the laptop at the office.
trabalho|o ecrã|screen|O ecrã do telemóvel partiu-se.|The phone screen broke.
trabalho|o telemóvel|mobile phone|Não tenho bateria no telemóvel.|My phone's battery is dead.
trabalho|a palavra-passe|password|Esqueci-me da palavra-passe.|I forgot my password.
saude|o centro de saúde|local health centre|Tenho consulta no centro de saúde.|I have an appointment at the health centre.
saude|o médico de família|GP, family doctor|Ainda não tenho médico de família.|I don't have a GP yet.
saude|a consulta|doctor's appointment|A consulta é às nove e meia.|The appointment is at half past nine.
saude|a receita|prescription; recipe|O médico passou-me uma receita.|The doctor gave me a prescription.
saude|a farmácia de serviço|on-duty pharmacy|Qual é a farmácia de serviço hoje?|Which pharmacy is on duty today?
saude|as urgências|A&E, emergency room|Levámo-lo às urgências.|We took him to A&E.
saude|a constipação|a cold|Apanhei uma constipação.|I caught a cold.
saude|a gripe|flu|Estive três dias de cama com gripe.|I was in bed for three days with flu.
saude|a febre|fever|O miúdo tem febre.|The kid has a temperature.
saude|a tosse|cough|Tenho uma tosse que não passa.|I have a cough that won't go away.
saude|a dor de cabeça|headache|Acordei com dor de cabeça.|I woke up with a headache.
saude|a dor de garganta|sore throat|Tens dor de garganta?|Do you have a sore throat?
saude|o comprimido|pill, tablet|Tome um comprimido depois do jantar.|Take one pill after dinner.
saude|a tensão arterial|blood pressure|Meço a tensão arterial todas as manhãs.|I measure my blood pressure every morning.
saude|as análises|blood tests|Tenho de fazer análises em jejum.|I have to do fasting blood tests.
saude|o seguro de saúde|health insurance|O seguro de saúde cobre a consulta.|The health insurance covers the appointment.
saude|as costas|back (body)|Doem-me as costas depois de surfar.|My back hurts after surfing.
saude|o joelho|knee|Torci o joelho a correr.|I twisted my knee running.
saude|o ombro|shoulder|Tenho o ombro dorido de remar.|My shoulder is sore from paddling.
saude|o tornozelo|ankle|Ela partiu o tornozelo.|She broke her ankle.
saude|o pulso|wrist; pulse|Uso o relógio no pulso esquerdo.|I wear my watch on my left wrist.
saude|a barriga|belly, tummy|Dói-me a barriga.|My tummy hurts.
saude|o dente|tooth|Tenho de ir ao dentista, dói-me um dente.|I need to go to the dentist, a tooth hurts.
saude|o sangue|blood|Vou dar sangue amanhã.|I'm giving blood tomorrow.
saude|a ferida|wound, cut|Limpa bem a ferida.|Clean the wound well.
natureza|o tempo|weather; time|Que tempo vai fazer amanhã?|What will the weather be like tomorrow?
natureza|a previsão do tempo|weather forecast|A previsão do tempo diz que vai chover.|The forecast says it's going to rain.
natureza|o céu|sky|O céu está muito limpo hoje.|The sky is very clear today.
natureza|a nuvem|cloud|Há nuvens a vir do mar.|There are clouds coming in from the sea.
natureza|a chuva|rain|Com esta chuva, ninguém sai de casa.|With this rain, nobody goes out.
natureza|o aguaceiro|rain shower|Vai haver aguaceiros à tarde.|There'll be showers in the afternoon.
natureza|a trovoada|thunderstorm|Houve uma trovoada fortíssima à noite.|There was a huge thunderstorm at night.
natureza|o nevoeiro|fog|Há nevoeiro na ponte.|There's fog on the bridge.
natureza|o vento|wind|Hoje está muito vento.|It's very windy today.
natureza|o calor|heat|Não aguento este calor.|I can't stand this heat.
natureza|o frio|cold|Está um frio de rachar.|It's freezing cold.
natureza|a humidade|humidity, damp|Com a humidade, a roupa não seca.|With the damp, the laundry won't dry.
natureza|a tempestade|storm|A tempestade derrubou várias árvores.|The storm knocked down several trees.
natureza|o relâmpago|lightning|Vi um relâmpago sobre o mar.|I saw lightning over the sea.
natureza|o arco-íris|rainbow|Depois da chuva apareceu um arco-íris.|After the rain a rainbow appeared.
natureza|a serra|mountain range, hills|Vamos passear à serra de Sintra.|We're going walking in the Sintra hills.
natureza|o rio|river|O Tejo é o maior rio de Portugal.|The Tagus is the longest river in Portugal.
natureza|o campo|countryside; field|Os meus avós moram no campo.|My grandparents live in the countryside.
natureza|a árvore|tree|Há uma árvore enorme no jardim.|There's a huge tree in the garden.
natureza|a folha|leaf; sheet of paper|As folhas já estão a cair.|The leaves are already falling.
natureza|está abafado|it's muggy|Está abafado, deve vir trovoada.|It's muggy, there must be a storm coming.
natureza|está a chover|it's raining|Leva o guarda-chuva, está a chover.|Take the umbrella, it's raining.
natureza|o guarda-chuva|umbrella|Esqueci-me do guarda-chuva no autocarro.|I left my umbrella on the bus.
mar|a onda|wave|As ondas hoje estão perfeitas.|The waves are perfect today.
mar|a maré|tide|A maré está a encher.|The tide is coming in.
mar|a maré cheia|high tide|Na maré cheia não há praia.|At high tide there's no beach.
mar|a maré vazia|low tide|Este pico funciona melhor na maré vazia.|This break works best at low tide.
mar|a ondulação|swell|Vem aí uma ondulação grande de noroeste.|A big north-west swell is coming.
mar|a corrente|current|Cuidado com a corrente perto das rochas.|Careful with the current near the rocks.
mar|a prancha|surfboard|Preciso de uma prancha maior para o inverno.|I need a bigger board for winter.
mar|o fato|wetsuit; suit|Em dezembro uso um fato de cinco milímetros.|In December I wear a five-millimetre wetsuit.
mar|o fato de banho|swimsuit|Não te esqueças do fato de banho.|Don't forget your swimsuit.
mar|a areia|sand|A areia está a escaldar.|The sand is scorching.
mar|o areal|stretch of beach|O areal da Costa da Caparica é enorme.|The Costa da Caparica beach is huge.
mar|a rocha|rock|Há rochas à esquerda do pico.|There are rocks to the left of the peak.
mar|o nadador-salvador|lifeguard|O nadador-salvador mandou-nos sair da água.|The lifeguard told us to get out of the water.
mar|a bandeira vermelha|red flag (no swimming)|Hoje está bandeira vermelha.|There's a red flag today.
mar|o protetor solar|sunscreen|Põe protetor solar antes de entrar na água.|Put sunscreen on before going in the water.
mar|o chapéu de sol|beach umbrella|Montámos o chapéu de sol ao pé das rochas.|We set up the beach umbrella near the rocks.
mar|a toalha|towel|Estende a toalha aqui.|Spread the towel out here.
mar|o mergulho|dip, dive|Vou dar um mergulho.|I'm going for a dip.
mar|a espuma|whitewater, foam|Os principiantes ficam na espuma.|Beginners stay in the whitewater.
mar|a costa|coast|A costa alentejana é selvagem.|The Alentejo coast is wild.
mar|o farol|lighthouse|Fomos a pé até ao farol.|We walked to the lighthouse.
mar|a gaivota|seagull|A gaivota roubou-me a sandes.|The seagull stole my sandwich.
mar|apanhar uma onda|to catch a wave|Apanhei uma onda enorme.|I caught a huge wave.
mar|remar|to paddle, row|Remei meia hora para chegar ao pico.|I paddled half an hour to reach the peak.
pessoas|os pais|parents|Os meus pais vêm visitar-nos em maio.|My parents are coming to visit us in May.
pessoas|os avós|grandparents|Os avós vivem no Porto.|The grandparents live in Porto.
pessoas|o neto|grandson|O neto mais novo tem três anos.|The youngest grandson is three.
pessoas|o irmão|brother|O meu irmão mora no Japão.|My brother lives in Japan.
pessoas|a irmã|sister|A minha irmã é mais velha do que eu.|My sister is older than me.
pessoas|o tio|uncle|O meu tio tem uma quinta no Douro.|My uncle has a farm in the Douro.
pessoas|a prima|cousin (woman)|A minha prima casa-se em junho.|My cousin is getting married in June.
pessoas|o sobrinho|nephew|O meu sobrinho faz anos amanhã.|My nephew's birthday is tomorrow.
pessoas|a sogra|mother-in-law|A minha sogra cozinha muito bem.|My mother-in-law cooks very well.
pessoas|o marido|husband|O marido dela é médico.|Her husband is a doctor.
pessoas|a mulher|wife; woman|A minha mulher é japonesa.|My wife is Japanese.
pessoas|o namorado|boyfriend|Ela veio com o namorado.|She came with her boyfriend.
pessoas|o miúdo|kid|Os miúdos estão a brincar na rua.|The kids are playing in the street.
pessoas|a rapariga|girl|Aquela rapariga trabalha na pastelaria.|That girl works at the pastry shop.
pessoas|o rapaz|boy, young man|O rapaz do café é muito simpático.|The guy at the café is very friendly.
pessoas|o vizinho|neighbour|O vizinho ajudou-me com a mudança.|The neighbour helped me with the move.
pessoas|o casamento|wedding; marriage|O casamento foi numa quinta.|The wedding was at a country estate.
pessoas|os anos|birthday (fazer anos)|Quando é que fazes anos?|When's your birthday?
pessoas|o bebé|baby|O bebé está a dormir.|The baby is sleeping.
pessoas|o casal|couple|Somos um casal luso-japonês.|We're a Portuguese-Japanese couple.
pessoas|o amigo|friend|Vou jantar com uns amigos.|I'm having dinner with some friends.
pessoas|a família|family|A família toda vem no Natal.|The whole family comes at Christmas.
compras|o supermercado|supermarket|Vou ao supermercado, precisas de alguma coisa?|I'm going to the supermarket, do you need anything?
compras|a loja|shop|A loja fecha às sete.|The shop closes at seven.
compras|a montra|shop window|Vi um casaco giro na montra.|I saw a nice coat in the window.
compras|o preço|price|O preço inclui IVA?|Does the price include VAT?
compras|os saldos|the sales|Os saldos começam em janeiro.|The sales start in January.
compras|o desconto|discount|Tem desconto para residentes?|Is there a discount for residents?
compras|a caixa|checkout, till; box|Pague na caixa, por favor.|Please pay at the checkout.
compras|o talão|till receipt|Quer o talão?|Do you want the receipt?
compras|o troco|change (money)|Fique com o troco.|Keep the change.
compras|o Multibanco|ATM; card payment|Posso pagar com Multibanco?|Can I pay by card?
compras|a moeda|coin; currency|Não tenho moedas para o parquímetro.|I don't have coins for the parking meter.
compras|a nota|banknote; grade|Só tenho uma nota de cinquenta.|I only have a fifty note.
compras|o saco|bag|Precisa de saco?|Do you need a bag?
compras|o provador|fitting room|Onde é o provador?|Where's the fitting room?
compras|o tamanho|size|Tem isto num tamanho maior?|Do you have this in a bigger size?
compras|caro|expensive|Este restaurante é muito caro.|This restaurant is very expensive.
compras|barato|cheap|A fruta no mercado é mais barata.|The fruit at the market is cheaper.
compras|a encomenda|order, parcel|A minha encomenda ainda não chegou.|My parcel hasn't arrived yet.
compras|a entrega|delivery|A entrega é grátis acima de trinta euros.|Delivery is free over thirty euros.
compras|a devolução|return, refund|Posso fazer a devolução sem talão?|Can I return it without a receipt?
compras|experimentar|to try (on)|Posso experimentar estas calças?|Can I try on these trousers?
adjetivos|cansado|tired|Estou cansado, vou deitar-me cedo.|I'm tired, I'm going to bed early.
adjetivos|chateado|annoyed, upset|Ficou chateado porque cheguei tarde.|He got annoyed because I was late.
adjetivos|preocupado|worried|Estou preocupado com o exame.|I'm worried about the exam.
adjetivos|contente|pleased, glad|Fiquei muito contente com a notícia.|I was very pleased with the news.
adjetivos|triste|sad|Ela está triste porque o cão morreu.|She's sad because the dog died.
adjetivos|aborrecido|bored; boring|O filme era tão aborrecido.|The film was so boring.
adjetivos|zangado|angry|Porque é que estás zangado comigo?|Why are you angry with me?
adjetivos|nervoso|nervous|Fico sempre nervoso antes de falar em público.|I always get nervous before speaking in public.
adjetivos|farto|fed up|Estou farto desta chuva.|I'm fed up with this rain.
adjetivos|giro|cute, nice-looking|Que cão tão giro!|What a cute dog!
adjetivos|fixe|cool, great (informal)|O concerto foi muito fixe.|The concert was really cool.
adjetivos|simpático|friendly, nice|Os vizinhos são muito simpáticos.|The neighbours are very friendly.
adjetivos|antipático|unfriendly, unpleasant|O funcionário foi bastante antipático.|The clerk was quite unpleasant.
adjetivos|esperto|clever, smart|O teu cão é muito esperto.|Your dog is very clever.
adjetivos|teimoso|stubborn|O meu pai é teimoso como uma mula.|My father is as stubborn as a mule.
adjetivos|preguiçoso|lazy|Ao domingo fico preguiçoso.|On Sundays I get lazy.
adjetivos|trabalhador|hard-working|Ela é muito trabalhadora.|She's very hard-working.
adjetivos|tímido|shy|Em criança era muito tímido.|As a child I was very shy.
adjetivos|engraçado|funny|Ele conta histórias muito engraçadas.|He tells very funny stories.
adjetivos|divertido|fun, entertaining|A festa foi divertida.|The party was fun.
adjetivos|orgulhoso|proud|Estou orgulhoso de ti.|I'm proud of you.
adjetivos|envergonhado|embarrassed|Fiquei envergonhado com o erro.|I was embarrassed by the mistake.
adjetivos|cheio|full|O autocarro vinha cheio.|The bus was full.
adjetivos|vazio|empty|O frigorífico está vazio.|The fridge is empty.
adjetivos|lindo|beautiful|Que dia lindo!|What a beautiful day!
adjetivos|calmo|calm, quiet|O mar hoje está calmo.|The sea is calm today.
quando|anteontem|the day before yesterday|Cheguei anteontem de Tóquio.|I got back from Tokyo the day before yesterday.
quando|depois de amanhã|the day after tomorrow|A reunião é depois de amanhã.|The meeting is the day after tomorrow.
quando|de madrugada|in the early hours|O voo sai de madrugada.|The flight leaves in the early hours.
quando|o fim de semana|weekend|O que vais fazer no fim de semana?|What are you doing at the weekend?
quando|a semana passada|last week|A semana passada choveu todos os dias.|Last week it rained every day.
quando|para a semana|next week|Para a semana vou ao Porto.|Next week I'm going to Porto.
quando|daqui a pouco|in a little while|Daqui a pouco saímos.|We're leaving in a little while.
quando|há bocado|a little while ago|Ele ligou há bocado.|He called a little while ago.
quando|já|already; right away|Já comeste?|Have you eaten already?
quando|ainda não|not yet|Ainda não acabei.|I haven't finished yet.
quando|logo|later (today); right away|Logo falamos.|We'll talk later.
quando|às vezes|sometimes|Às vezes vou a pé para o trabalho.|Sometimes I walk to work.
quando|muitas vezes|often|Vamos muitas vezes à Ericeira.|We often go to Ericeira.
quando|raramente|rarely|Raramente vejo televisão.|I rarely watch TV.
quando|de vez em quando|now and then|De vez em quando como um pastel de nata.|Now and then I eat a custard tart.
quando|cedo|early|Amanhã tenho de acordar cedo.|Tomorrow I have to get up early.
quando|tarde|late|Já é tarde, vamos embora.|It's late, let's go.
quando|entretanto|meanwhile|Entretanto, começou a chover.|Meanwhile, it started to rain.
quando|ultimamente|lately|Ultimamente tenho dormido mal.|Lately I've been sleeping badly.
quando|antigamente|in the old days|Antigamente não havia tantos turistas.|In the old days there weren't so many tourists.
quando|a seguir|next, afterwards|A seguir vamos jantar.|Afterwards we're going to have dinner.
quando|daqui a uma semana|a week from now|Daqui a uma semana estou de férias.|A week from now I'll be on holiday.
conectores|portanto|so, therefore|Está a chover, portanto não vamos à praia.|It's raining, so we're not going to the beach.
conectores|contudo|however|O plano é bom; contudo, é caro.|The plan is good; however, it's expensive.
conectores|no entanto|nevertheless|Estava cansado; no entanto, foi treinar.|He was tired; nevertheless, he went to train.
conectores|embora|although (+ subjunctive)|Embora esteja frio, vou surfar.|Although it's cold, I'm going surfing.
conectores|aliás|actually, in fact; besides|Não gosto de bacalhau, aliás, não gosto de peixe.|I don't like cod; actually, I don't like fish.
conectores|ou seja|in other words|Chego às dez, ou seja, depois do jantar.|I arrive at ten, in other words, after dinner.
conectores|por isso|that's why, so|Perdi o comboio, por isso cheguei tarde.|I missed the train, that's why I was late.
conectores|apesar de|despite|Apesar da chuva, o jogo continuou.|Despite the rain, the game went on.
conectores|enquanto|while|Lê enquanto espera.|He reads while he waits.
conectores|caso|in case, if (+ subjunctive)|Caso precises, liga-me.|In case you need anything, call me.
conectores|a não ser que|unless (+ subjunctive)|Vamos a pé, a não ser que chova.|We'll walk, unless it rains.
conectores|desde que|as long as; since|Podes ir, desde que voltes cedo.|You can go, as long as you come back early.
conectores|afinal|after all, in the end|Afinal não vens?|So you're not coming after all?
conectores|pelo menos|at least|Dorme pelo menos sete horas.|Sleep at least seven hours.
conectores|de facto|indeed, in fact|De facto, tens razão.|Indeed, you're right.
conectores|se calhar|maybe, probably|Se calhar ele já saiu.|Maybe he's already left.
conectores|pois|yes, right (agreeing)|Pois, também acho.|Right, I think so too.
conectores|tanto faz|it doesn't matter, whatever|Praia ou piscina? Tanto faz.|Beach or pool? Either is fine.
conectores|ainda por cima|on top of that|Perdi o autocarro e ainda por cima choveu.|I missed the bus and on top of that it rained.
conectores|mesmo assim|even so|Estava frio, mas mesmo assim fomos.|It was cold, but even so we went.
conectores|além disso|besides, moreover|É barato e, além disso, é perto.|It's cheap and, besides, it's close.
conectores|por acaso|by chance; actually|Por acaso tens um carregador?|Do you happen to have a charger?
verbos|esquecer|to forget|Nunca esqueço uma cara.|I never forget a face.
verbos|acontecer|to happen|O que é que aconteceu?|What happened?
verbos|desistir|to give up|Não desistas agora!|Don't give up now!
verbos|resolver|to solve, sort out|Já resolvi o problema do esquentador.|I've sorted out the water heater problem.
verbos|mexer|to stir; to touch, move|Não mexas nas minhas coisas.|Don't touch my things.
verbos|partir|to leave; to break|Parti um copo.|I broke a glass.
verbos|apanhar|to catch, pick up|Vou apanhar o comboio das oito.|I'm going to catch the eight o'clock train.
verbos|arrumar|to tidy, put away|Arruma o quarto antes de saíres.|Tidy your room before you go out.
verbos|deixar|to leave (behind); to let|Deixei o casaco no carro.|I left my coat in the car.
verbos|mudar|to change; to move (house)|Mudámos de casa no verão.|We moved house in the summer.
verbos|parecer|to seem, look like|Pareces cansado.|You look tired.
verbos|conseguir|to manage to, be able to|Não consigo abrir a porta.|I can't open the door.
verbos|discutir|to argue; to discuss|Eles discutem por tudo e por nada.|They argue about everything and nothing.
verbos|dividir|to split, share|Vamos dividir a conta.|Let's split the bill.
verbos|insistir|to insist|Ela insistiu em pagar.|She insisted on paying.
verbos|permitir|to allow|Não é permitido fumar aqui.|Smoking isn't allowed here.
verbos|proteger|to protect|O fato protege do frio.|The wetsuit protects you from the cold.
verbos|oferecer|to give (as a gift); to offer|O que lhe vais oferecer nos anos?|What are you giving him for his birthday?
verbos|seguir|to follow; to carry on|Siga as placas para o centro.|Follow the signs for the centre.
verbos|sentir|to feel|Sinto-me muito melhor hoje.|I feel much better today.
verbos|perder|to lose; to miss|Perdi as chaves outra vez.|I lost the keys again.
verbos|procurar|to look for|Estou à procura de um apartamento.|I'm looking for a flat.
verbos|levar|to take, carry|Leva um casaco, vai arrefecer.|Take a jacket, it's going to get cold.
verbos|acordar|to wake up|Acordo sempre às sete.|I always wake up at seven.
verbos|alugar|to rent, hire|Alugámos um carro no Algarve.|We hired a car in the Algarve.
verbos|ligar|to phone; to switch on|Liga-me quando chegares.|Call me when you arrive.
verbos|encontrar|to find; to meet|Encontrei-a no mercado.|I bumped into her at the market.
verbos|esperar|to wait; to hope|Espera por mim!|Wait for me!
falsos|puxar|to pull (not push!)|Para abrir, tem de puxar a porta.|To open it, you have to pull the door.
falsos|empurrar|to push|Empurre a porta com força.|Push the door hard.
falsos|constipado|having a cold (not constipated)|Estou constipado, não vou trabalhar.|I have a cold, I'm not going to work.
falsos|esquisito|weird, strange (not exquisite)|Este iogurte tem um sabor esquisito.|This yogurt tastes weird.
falsos|a propina|tuition fee (not a tip)|As propinas da universidade subiram.|University fees went up.
falsos|o apelido|surname (not nickname)|Qual é o seu apelido?|What's your surname?
falsos|a alcunha|nickname|Na escola, a minha alcunha era "Japa".|At school, my nickname was "Japa".
falsos|a pasta|folder, briefcase; paste|Guarda os papéis nesta pasta.|Keep the papers in this folder.
falsos|a livraria|bookshop (not library)|A Bertrand é a livraria mais antiga do mundo.|Bertrand is the oldest bookshop in the world.
falsos|a biblioteca|library|Vou estudar para a biblioteca.|I'm going to study at the library.
falsos|o parente|relative (not parent)|Tenho parentes no Brasil.|I have relatives in Brazil.
falsos|assistir|to watch, attend (not assist)|Assisti ao jogo no café.|I watched the game at the café.
falsos|pretender|to intend (not pretend)|Pretendo mudar de casa este ano.|I intend to move house this year.
falsos|fingir|to pretend|Ele fingiu que não me viu.|He pretended he didn't see me.
falsos|a novela|soap opera (not novel)|A minha sogra vê a novela todas as noites.|My mother-in-law watches the soap every night.
falsos|o romance|novel|Estou a ler um romance de Saramago.|I'm reading a Saramago novel.
falsos|atualmente|currently (not actually)|Atualmente moro em Lisboa.|I currently live in Lisbon.
falsos|na verdade|actually, in fact|Na verdade, não gosto muito de praia.|Actually, I don't really like the beach.
falsos|sensível|sensitive (not sensible)|Tenho a pele sensível ao sol.|My skin is sensitive to the sun.
falsos|sensato|sensible|Foi uma decisão sensata.|It was a sensible decision.
falsos|o colégio|private school (not college)|Os miúdos andam num colégio inglês.|The kids go to an English private school.
falsos|a fábrica|factory (not fabric)|O meu avô trabalhava numa fábrica de cortiça.|My grandfather worked in a cork factory.
falsos|o tecido|fabric, cloth|Este tecido é linho.|This fabric is linen.
falsos|a lâmpada|light bulb (not lamp)|Fundiu-se a lâmpada da cozinha.|The kitchen light bulb has blown.
falsos|o costume|habit, custom (not costume)|Como de costume, ele chegou atrasado.|As usual, he arrived late.
falsos|a educação|manners, upbringing; education|Que falta de educação!|How rude!
falsos|a data|date (not data)|Qual é a data de hoje?|What's today's date?
falsos|os dados|data; dice|Os dados mostram uma subida.|The data shows a rise.
`;

function parse(raw) {
  return raw.trim().split("\n").map((line) => {
    const [topic, pt, en, ex, exEn] = line.split("|").map((s) => s.trim());
    return { id: "w" + hash(`${pt}|${en}`), topic, pt, en, ex: ex || "", exEn: exEn || "", src: "b" };
  });
}
export const WORDS = parse(RAW);

// ---------- CEFR level per word (anything not listed is B1) ----------
export const WORD_LEVELS = ["A1", "A2", "B1", "B2"];
const LEVEL_LISTS = {
  A1: `o frigorífico, a casa de banho, o quarto, a sala, a cozinha, a chave, a varanda, o armário, o pequeno-almoço, o pão,
    o queijo, a manteiga, o morango, a cebola, o frango, o arroz, o sumo, os ovos, a sobremesa, a padaria, a bica, a torrada,
    a ementa, a conta, a chávena, a colher, o garfo, a faca, o autocarro, o comboio, o elétrico, a estação, em frente,
    as férias, a mala, o voo, o bilhete, o passaporte, o chefe, o colega, a empresa, o telemóvel, a morada, o dente,
    a barriga, a febre, a dor de cabeça, o tempo, o céu, a chuva, o vento, o calor, o frio, a árvore, o rio, a areia,
    a toalha, o fato de banho, os pais, os avós, o irmão, a irmã, o tio, o marido, a mulher, o amigo, a família, o bebé,
    o rapaz, a rapariga, o supermercado, a loja, o preço, o tamanho, caro, barato, cansado, contente, triste, lindo, cheio,
    o fim de semana, às vezes, muitas vezes, cedo, tarde, já, ainda não, depois de amanhã, a semana passada, por isso,
    está a chover, o guarda-chuva, a onda, o saco`,
  A2: `o fogão, o forno, o micro-ondas, a máquina de lavar a roupa, a máquina de lavar a loiça, o corredor, a renda,
    a vizinha, o lixo, a gaveta, o lençol, a almofada, o candeeiro, a tomada, o lanche, o fiambre, o ananás, o pêssego,
    o alho, os legumes, o bacalhau, a sardinha, o polvo, o azeite, a pimenta, a panela, a frigideira, o talho, o galão,
    a meia de leite, a pastelaria, o pastel de nata, a tosta mista, o prego, a bifana, o prato do dia, o empregado de mesa,
    a gorjeta, a esplanada, a imperial, o vinho da casa, o guardanapo, bem passado, mal passado, a paragem, o passe,
    a passadeira, o semáforo, o estacionamento, o trânsito, a esquina, os correios, o bairro, o miradouro,
    apanhar o autocarro, ao pé de, a bagagem de mão, o atraso, o cartão de embarque, a reserva, a fila, ida e volta,
    o destino, fazer as malas, a reunião, o contrato, o recibo, o NIF, o formulário, o horário, o portátil, o ecrã,
    a palavra-passe, o centro de saúde, a consulta, a receita, a farmácia de serviço, a constipação, a gripe, a tosse,
    a dor de garganta, o comprimido, as costas, o joelho, o ombro, o sangue, a previsão do tempo, a nuvem, o nevoeiro,
    o campo, a folha, a maré, a prancha, a rocha, o nadador-salvador, a bandeira vermelha, o protetor solar,
    o chapéu de sol, o mergulho, o farol, a gaivota, apanhar uma onda, o neto, a prima, o sobrinho, a sogra, o namorado,
    o miúdo, o vizinho, o casamento, os anos, o casal, a montra, os saldos, o desconto, a caixa, o talão, o troco,
    o Multibanco, a moeda, a nota, o provador, a encomenda, a entrega, experimentar, chateado, preocupado, aborrecido,
    zangado, nervoso, giro, fixe, simpático, esperto, tímido, engraçado, divertido, vazio, calmo, anteontem,
    de madrugada, para a semana, daqui a pouco, há bocado, logo, raramente, de vez em quando, a seguir,
    daqui a uma semana, portanto, enquanto, pelo menos, se calhar, pois, tanto faz, por acaso, esquecer, acontecer,
    partir, apanhar, arrumar, deixar, mudar, conseguir, dividir, oferecer, seguir, sentir, perder, procurar, levar,
    acordar, alugar, ligar, encontrar, esperar, empurrar, puxar, a biblioteca, a livraria, o apelido, a data,
    atualmente, na verdade`,
  B2: `o condomínio, a fechadura, o sótão, a portagem, a rotunda, a calçada, a fronteira, o fuso horário,
    a Segurança Social, a tensão arterial, a trovoada, o relâmpago, a ondulação, a corrente, o areal, a espuma,
    envergonhado, orgulhoso, teimoso, preguiçoso, antigamente, entretanto, ultimamente, contudo, no entanto, aliás,
    a não ser que, desde que, ainda por cima, insistir, permitir, proteger, desistir, pretender, fingir, sensato,
    a alcunha, o tecido, a fábrica, os dados`,
};
export const LEVEL_OF = {};
for (const [lvl, list] of Object.entries(LEVEL_LISTS)) for (const pt of list.split(",")) LEVEL_OF[pt.trim()] = lvl;
for (const w of WORDS) w.lvl = LEVEL_OF[w.pt] || "B1";

/** Make a user/AI word into a proper item (same shape as built-ins). */
export function makeWord({ pt, en, ex = "", exEn = "", topic = "mine", lvl = "" }, src) {
  pt = (pt || "").trim().replace(/\s+/g, " "); // keep capitals (names); grading ignores case
  return { id: (src === "ai" ? "x" : "m") + hash(`${pt}|${en.trim()}`), topic, pt, en: en.trim(), ex: ex.trim(), exEn: exEn.trim(), src, lvl };
}

// ---------- speaking / shadowing comparison ----------
const words_ = (s) => stripAccents(norm(s)).replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter(Boolean);

/** Did any recognised alternative contain the word? Articles are optional (hard to hear). */
export function spokenMatches(alternatives, answer) {
  const target = words_(splitArticle(answer)[1]).join(" ");
  return alternatives.some((alt) => ` ${words_(alt).join(" ")} `.includes(` ${target} `));
}

/** Shadowing: which words of the model sentence were recognised. Returns [{ w, hit }] and a score 0–100. */
export function shadowDiff(model, heard) {
  const got = words_(heard);
  const toks = model.split(/\s+/).filter(Boolean).map((w) => ({ w, key: words_(w).join(" ") }));
  const marks = toks.map(({ w, key }) => {
    const i = key ? got.indexOf(key) : -1;
    if (i >= 0) got.splice(i, 1);
    return { w, hit: !key || i >= 0 };
  });
  const scored = toks.filter((t) => t.key).length || 1;
  return { marks, score: Math.round((100 * marks.filter((m, i) => m.hit && toks[i].key).length) / scored) };
}

// ---------- grading ----------
const ARTICLE = /^(o|a|os|as|um|uma)\s+/;
const norm = (s) => (s || "").trim().toLowerCase().replace(/\s+/g, " ").replace(/[.!?]+$/, "");
export function splitArticle(s) {
  const m = norm(s).match(ARTICLE);
  return m ? [m[1], norm(s).slice(m[0].length)] : ["", norm(s)];
}

/**
 * Typed EN→PT answer. Returns { result: "ok"|"near"|"wrong", note }.
 * Gender is part of the word: a missing or wrong article is a near miss, as are accents.
 */
export function gradeWord(typed, answer) {
  const t = norm(typed);
  const a = norm(answer);
  if (t === a) return { result: "ok" };
  const [artA, coreA] = splitArticle(a);
  const [artT, coreT] = splitArticle(t);
  const coreOk = coreT === coreA;
  const coreNear = !coreOk && stripAccents(coreT) === stripAccents(coreA);
  if (!coreOk && !coreNear) return { result: "wrong" };
  if (artA && !artT) return { result: "near", note: "Learn it with the article — the gender matters." };
  if (artA && artT !== artA) return { result: "near", note: `Gender: it's “${artA}”, not “${artT}”.` };
  if (!artA && artT && coreOk) return { result: "ok" }; // added an article to a non-noun: harmless
  return { result: "near", note: "Mind the accents." };
}

/** 3 wrong options from the same topic (fallback: all words), never sharing the meaning. */
export function wordDistractors(word, all, field, rnd = Math.random) {
  const same = all.filter((w) => w.topic === word.topic);
  const ok = (w) => w.id !== word.id && w[field] !== word[field] && w.en !== word.en && w.pt !== word.pt;
  const picks = [];
  for (const src of [same, all]) {
    const cand = src.filter((w) => ok(w) && !picks.includes(w[field]));
    while (picks.length < 3 && cand.length) {
      const w = cand.splice(Math.floor(rnd() * cand.length), 1)[0];
      if (!picks.includes(w[field])) picks.push(w[field]);
    }
  }
  return picks;
}

/** If the word is (or starts with) a verb the conjugation engine knows, return the infinitive. */
export function verbOf(word) {
  const first = norm(word.pt).split(" ")[0]; // verbs never carry an article ("a seguir" is not seguir)
  return VERBS[first] ? first : null;
}
