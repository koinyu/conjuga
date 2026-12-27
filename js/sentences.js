// Built-in sentence bank. Format: "tense|person|verb|sentence with ___|English"
// person: 0 eu · 1 tu · 2 ele/ela/você · 3 nós · 4 eles/elas/vocês
// The answer is computed by the conjugation engine, never stored here.
const RAW = `
pres|0|morar|Eu ___ em Lisboa há dois anos.|I have lived in Lisbon for two years.
pres|1|falar|Tu ___ muito bem português!|You speak Portuguese very well!
pres|2|trabalhar|A Ana ___ num banco.|Ana works at a bank.
pres|3|estudar|Nós ___ português todas as manhãs.|We study Portuguese every morning.
pres|4|gostar|Eles ___ muito de bacalhau.|They really like salt cod.
pres|0|tomar|Eu ___ sempre um café depois do almoço.|I always have a coffee after lunch.
pres|1|comprar|Onde é que tu ___ o pão?|Where do you buy the bread?
pres|2|andar|O Rui ___ de bicicleta ao fim de semana.|Rui rides his bike at the weekend.
pres|3|jantar|Nós ___ normalmente às oito.|We usually have dinner at eight.
pres|4|chegar|Os comboios ___ sempre atrasados.|The trains always arrive late.
pres|0|ficar|Eu ___ em casa quando chove.|I stay at home when it rains.
pres|1|cozinhar|Tu ___ muito bem!|You cook very well!
pres|2|nadar|A Maria ___ no mar mesmo no inverno.|Maria swims in the sea even in winter.
pres|3|apanhar|Nós ___ o autocarro à esquina.|We catch the bus at the corner.
pres|4|viajar|Os meus pais ___ muito.|My parents travel a lot.
pres|0|esperar|Eu ___ por ti no café.|I'll wait for you at the café.
pres|1|levar|Tu ___ o guarda-chuva?|Are you taking the umbrella?
pres|2|precisar|Ele ___ de ajuda com as malas.|He needs help with the suitcases.
pres|3|alugar|Nós ___ um carro no Algarve.|We're renting a car in the Algarve.
pres|4|acabar|As aulas ___ em junho.|Classes end in June.
pres|0|comer|Eu não ___ carne.|I don't eat meat.
pres|1|beber|O que é que tu ___?|What are you drinking?
pres|2|escrever|A professora ___ no quadro.|The teacher writes on the board.
pres|3|aprender|Nós ___ muito com estas séries.|We learn a lot from these series.
pres|4|vender|Eles ___ fruta no mercado.|They sell fruit at the market.
pres|0|viver|Eu ___ perto da praia.|I live near the beach.
pres|1|correr|Tu ___ todos os dias?|Do you run every day?
pres|2|receber|Ela ___ muitos e-mails.|She gets a lot of emails.
pres|3|compreender|Nós ___ quase tudo.|We understand almost everything.
pres|4|responder|Eles nunca ___ às mensagens.|They never answer messages.
pres|0|abrir|Eu ___ a janela, está calor.|I'll open the window, it's hot.
pres|1|partir|A que horas tu ___ amanhã?|What time do you leave tomorrow?
pres|2|decidir|O chefe ___ tudo sozinho.|The boss decides everything alone.
pres|3|assistir|Nós ___ às aulas online.|We attend the classes online.
pres|4|discutir|Eles ___ sempre sobre futebol.|They always argue about football.
pres|0|ser|Eu ___ japonês.|I'm Japanese.
pres|1|ser|Tu ___ de onde?|Where are you from?
pres|2|ser|Lisboa ___ uma cidade linda.|Lisbon is a beautiful city.
pres|3|ser|Nós ___ vizinhos.|We are neighbours.
pres|4|ser|Eles ___ muito simpáticos.|They're very nice.
pres|0|estar|Eu ___ cansado hoje.|I'm tired today.
pres|1|estar|Como ___ tu?|How are you?
pres|2|estar|O tempo ___ ótimo.|The weather is great.
pres|3|estar|Nós ___ a ver um filme.|We're watching a film.
pres|4|estar|Os miúdos ___ na praia.|The kids are at the beach.
pres|0|ter|Eu ___ um cão chamado Reeon.|I have a dog called Reeon.
pres|1|ter|Tu ___ tempo amanhã?|Do you have time tomorrow?
pres|2|ter|Ela ___ dois irmãos.|She has two brothers.
pres|3|ter|Nós ___ de sair às sete.|We have to leave at seven.
pres|4|ter|Eles ___ uma casa no Porto.|They have a house in Porto.
pres|0|ir|Eu ___ ao ginásio às segundas.|I go to the gym on Mondays.
pres|1|ir|Tu ___ à festa?|Are you going to the party?
pres|2|ir|O João ___ de comboio.|João is going by train.
pres|3|ir|Nós ___ jantar fora hoje.|We're going out for dinner today.
pres|4|ir|Eles ___ para o Algarve em agosto.|They go to the Algarve in August.
pres|0|fazer|Eu ___ o jantar hoje.|I'll make dinner today.
pres|1|fazer|O que é que tu ___ ao fim de semana?|What do you do at weekends?
pres|2|fazer|Hoje ___ muito frio.|It's very cold today.
pres|3|fazer|Nós ___ surf de manhã.|We surf in the morning.
pres|4|fazer|Eles ___ muito barulho.|They make a lot of noise.
pres|0|dizer|Eu ___ sempre a verdade.|I always tell the truth.
pres|2|dizer|Como se ___ isto em português?|How do you say this in Portuguese?
pres|2|dizer|Ela ___ que está doente.|She says she's ill.
pres|4|dizer|Eles ___ que o restaurante é bom.|They say the restaurant is good.
pres|0|poder|___ abrir a porta, por favor?|Can I open the door, please?
pres|1|poder|Tu ___ ajudar-me?|Can you help me?
pres|3|poder|Nós ___ ir a pé.|We can walk there.
pres|4|poder|Eles não ___ vir hoje.|They can't come today.
pres|0|querer|Eu ___ um galão, por favor.|I'd like a galão, please.
pres|1|querer|Tu ___ vir connosco?|Do you want to come with us?
pres|2|querer|Ele ___ aprender a surfar.|He wants to learn to surf.
pres|3|querer|Nós ___ mudar de casa.|We want to move house.
pres|0|saber|Eu não ___ onde fica a estação.|I don't know where the station is.
pres|1|saber|Tu ___ nadar?|Can you swim?
pres|2|saber|Ninguém ___ a resposta.|Nobody knows the answer.
pres|4|saber|Eles ___ falar quatro línguas.|They can speak four languages.
pres|0|ver|Eu ___ o mar da minha janela.|I see the sea from my window.
pres|1|ver|Tu ___ aquele barco?|Do you see that boat?
pres|3|ver|Nós ___ séries da RTP à noite.|We watch RTP series in the evening.
pres|4|ver|Eles ___ televisão demais.|They watch too much TV.
pres|0|vir|Eu ___ de Tóquio.|I come from Tokyo.
pres|1|vir|Tu ___ jantar cá a casa?|Are you coming to dinner at our place?
pres|2|vir|O autocarro ___ aí.|The bus is coming.
pres|4|vir|Os meus amigos ___ amanhã.|My friends are coming tomorrow.
pres|0|dar|Eu ___ comida ao cão às sete.|I feed the dog at seven.
pres|2|dar|Esta janela ___ para o jardim.|This window looks onto the garden.
pres|0|pôr|Eu ___ a mesa.|I'll set the table.
pres|1|pôr|Onde é que tu ___ as chaves?|Where do you put the keys?
pres|2|pôr|Ela ___ açúcar no café.|She puts sugar in her coffee.
pres|0|trazer|Eu ___ o vinho.|I'll bring the wine.
pres|1|trazer|Tu ___ a sobremesa?|Will you bring dessert?
pres|0|sair|Eu ___ de casa às oito.|I leave home at eight.
pres|1|sair|A que horas tu ___ do trabalho?|What time do you leave work?
pres|3|sair|Nós ___ à noite às sextas.|We go out on Friday nights.
pres|0|ler|Eu ___ o jornal todas as manhãs.|I read the paper every morning.
pres|1|ler|Tu ___ muito?|Do you read a lot?
pres|4|ler|Eles ___ livros em inglês.|They read books in English.
pres|0|ouvir|Eu ___ música enquanto trabalho.|I listen to music while I work.
pres|1|ouvir|Tu ___ o barulho?|Do you hear the noise?
pres|0|pedir|Eu ___ sempre a conta no fim.|I always ask for the bill at the end.
pres|0|perder|Eu ___ sempre os óculos.|I always lose my glasses.
pres|0|dormir|Eu ___ mal quando está calor.|I sleep badly when it's hot.
pres|1|dormir|Tu ___ bem?|Do you sleep well?
pres|0|sentir|Eu ___ falta do Japão.|I miss Japan.
pres|0|preferir|Eu ___ chá a café.|I prefer tea to coffee.
pres|0|vestir|Eu ___ um casaco porque está frio.|I put on a coat because it's cold.
pres|0|seguir|Eu ___ as instruções.|I follow the instructions.
pres|0|servir|Eu ___ o vinho?|Shall I serve the wine?
pres|0|repetir|Eu ___ a frase em voz alta.|I repeat the sentence out loud.
pres|0|conhecer|Eu não ___ o Porto.|I don't know Porto.
pres|0|conseguir|Eu não ___ abrir a garrafa.|I can't open the bottle.
pres|0|esquecer|Eu ___ sempre o nome dela.|I always forget her name.
pres|0|proteger|Eu ___ a pele com protetor solar.|I protect my skin with sunscreen.
pres|2|parecer|Ela ___ cansada.|She looks tired.
pres|2|chover|___ muito em novembro.|It rains a lot in November.
pres|2|acontecer|O que é que ___?|What's happening?
pres|3|passear|Nós ___ à beira-rio ao domingo.|We stroll by the river on Sundays.
pres|0|passear|Eu ___ o cão duas vezes por dia.|I walk the dog twice a day.
pres|3|acordar|Nós ___ cedo durante a semana.|We wake up early during the week.
pres|1|pensar|O que é que tu ___ disto?|What do you think of this?
pres|4|fechar|As lojas ___ às sete.|The shops close at seven.
pres|0|limpar|Eu ___ a casa ao sábado.|I clean the house on Saturdays.
pres|1|tocar|Tu ___ guitarra?|Do you play the guitar?
pres|4|jogar|Os miúdos ___ à bola no parque.|The kids play football in the park.
pres|0|pagar|Eu ___ desta vez.|I'll pay this time.
pps|0|comprar|Ontem eu ___ um telemóvel novo.|Yesterday I bought a new mobile phone.
pps|1|falar|Tu já ___ com a senhoria?|Have you spoken to the landlady yet?
pps|2|chegar|O comboio ___ às dez.|The train arrived at ten.
pps|3|jantar|Ontem nós ___ num restaurante em Alfama.|Yesterday we had dinner at a restaurant in Alfama.
pps|4|trabalhar|Eles ___ até tarde na sexta-feira.|They worked late on Friday.
pps|0|chegar|Eu ___ a casa à meia-noite.|I got home at midnight.
pps|0|começar|Eu ___ a estudar português no ano passado.|I started studying Portuguese last year.
pps|0|ficar|Eu ___ muito contente com a notícia.|I was very happy with the news.
pps|0|pagar|Eu já ___ a conta.|I've already paid the bill.
pps|0|almoçar|Eu ___ com a minha mulher.|I had lunch with my wife.
pps|0|explicar|Eu ___ tudo ao médico.|I explained everything to the doctor.
pps|0|ligar|Eu ___ ao Pedro ontem, mas ele não atendeu.|I called Pedro yesterday, but he didn't answer.
pps|0|procurar|Eu ___ as chaves por todo o lado.|I looked for the keys everywhere.
pps|0|tocar|Eu ___ à campainha duas vezes.|I rang the bell twice.
pps|0|jogar|No domingo eu ___ ténis.|On Sunday I played tennis.
pps|1|estudar|Tu ___ para o exame?|Did you study for the exam?
pps|1|gostar|Tu ___ do filme?|Did you like the film?
pps|1|tomar|Tu já ___ o pequeno-almoço?|Have you had breakfast yet?
pps|1|acordar|A que horas tu ___ hoje?|What time did you wake up today?
pps|2|nadar|A Rita ___ até à boia.|Rita swam out to the buoy.
pps|2|ajudar|O vizinho ___ com a mudança.|The neighbour helped with the move.
pps|2|deixar|Ela ___ o carro na garagem.|She left the car in the garage.
pps|2|mudar|O tempo ___ de repente.|The weather changed suddenly.
pps|3|visitar|No verão passado nós ___ os Açores.|Last summer we visited the Azores.
pps|3|viajar|Nós ___ de comboio até ao Porto.|We travelled by train to Porto.
pps|3|cozinhar|Nós ___ arroz de pato para os amigos.|We cooked duck rice for our friends.
pps|3|passear|Ontem nós ___ pela Baixa.|Yesterday we walked around the Baixa.
pps|3|alugar|Nós ___ um apartamento na Ericeira.|We rented a flat in Ericeira.
pps|3|acabar|Nós ___ o projeto ontem.|We finished the project yesterday.
pps|3|apanhar|Nós ___ o último barco.|We caught the last boat.
pps|4|chamar|Eles ___ um táxi.|They called a taxi.
pps|4|cantar|Elas ___ fado até às duas.|They sang fado until two.
pps|4|dançar|Eles ___ a noite toda.|They danced all night.
pps|4|entrar|Os ladrões ___ pela janela.|The burglars came in through the window.
pps|4|encontrar|Eles ___ um gato na rua.|They found a cat in the street.
pps|0|comer|Eu ___ sardinhas no Santo António.|I ate sardines at the Santo António festival.
pps|1|beber|Tu ___ demais ontem!|You drank too much yesterday!
pps|2|escrever|Ela ___ uma carta à avó.|She wrote a letter to her grandmother.
pps|3|aprender|Nós ___ muito nesta viagem.|We learned a lot on this trip.
pps|4|vender|Eles ___ a casa no mês passado.|They sold the house last month.
pps|0|receber|Eu ___ a tua mensagem.|I got your message.
pps|1|perder|Tu ___ o autocarro?|Did you miss the bus?
pps|2|chover|Ontem ___ o dia todo.|Yesterday it rained all day.
pps|3|correr|Nós ___ dez quilómetros.|We ran ten kilometres.
pps|4|responder|Eles não ___ ao meu e-mail.|They didn't answer my email.
pps|0|abrir|Eu ___ a garrafa de vinho.|I opened the bottle of wine.
pps|1|decidir|Já ___ o que vais pedir?|Have you decided what you'll order?
pps|2|partir|Ele ___ um copo.|He broke a glass.
pps|3|assistir|Nós ___ ao jogo no café.|We watched the match at the café.
pps|4|discutir|Eles ___ por causa do dinheiro.|They argued about the money.
pps|0|dormir|Eu ___ muito mal esta noite.|I slept very badly last night.
pps|1|ouvir|Tu ___ o trovão?|Did you hear the thunder?
pps|2|pedir|Ela ___ um bitoque.|She ordered a bitoque.
pps|3|sentir|Nós ___ o terramoto.|We felt the earthquake.
pps|2|ser|O jantar ___ ótimo.|Dinner was great.
pps|0|ir|Ontem eu ___ ao cinema.|Yesterday I went to the cinema.
pps|1|ir|Tu ___ à praia no domingo?|Did you go to the beach on Sunday?
pps|2|ir|Ela ___ ao médico de manhã.|She went to the doctor in the morning.
pps|3|ir|Nós ___ a Sintra no sábado.|We went to Sintra on Saturday.
pps|4|ir|Eles ___ embora cedo.|They left early.
pps|2|ser|Foi ela que ___? Não, ___ ele.|Skip
pps|0|estar|Eu ___ em Madrid na semana passada.|I was in Madrid last week.
pps|1|estar|Tu ___ doente ontem?|Were you ill yesterday?
pps|2|estar|O dia ___ lindo.|It was a lovely day.
pps|3|estar|Nós ___ duas horas na fila.|We spent two hours in the queue.
pps|4|estar|Eles ___ cá no Natal.|They were here at Christmas.
pps|0|ter|Eu ___ uma ideia.|I had an idea.
pps|1|ter|Tu ___ sorte!|You were lucky!
pps|2|ter|Ela ___ um bebé em março.|She had a baby in March.
pps|3|ter|Nós ___ um problema com o carro.|We had a problem with the car.
pps|4|ter|Eles ___ de esperar uma hora.|They had to wait an hour.
pps|0|fazer|Eu ___ um bolo para o teu aniversário.|I made a cake for your birthday.
pps|1|fazer|O que é que tu ___ no fim de semana?|What did you do at the weekend?
pps|2|fazer|Ontem ___ muito calor.|It was very hot yesterday.
pps|3|fazer|Nós ___ surf na Costa da Caparica.|We surfed at Costa da Caparica.
pps|4|fazer|Eles ___ as malas à pressa.|They packed in a hurry.
pps|0|dizer|Eu já te ___ isso!|I've already told you that!
pps|1|dizer|O que é que tu lhe ___?|What did you tell him?
pps|2|dizer|Ela ___ que vinha mais tarde.|She said she'd come later.
pps|4|dizer|Eles ___ que não.|They said no.
pps|0|poder|Eu não ___ ir à reunião.|I couldn't go to the meeting.
pps|2|poder|Ele não ___ vir.|He couldn't come.
pps|4|poder|Eles não ___ entrar.|They couldn't get in.
pps|0|querer|Eu não ___ incomodar.|I didn't want to bother you.
pps|2|querer|Ela não ___ comer nada.|She refused to eat anything.
pps|0|saber|Eu só ___ a notícia hoje.|I only found out the news today.
pps|1|saber|Como é que tu ___?|How did you find out?
pps|0|ver|Eu ___ o pôr do sol no Cabo da Roca.|I saw the sunset at Cabo da Roca.
pps|1|ver|Tu ___ o jogo ontem?|Did you see the match yesterday?
pps|2|ver|Ela ___ um golfinho!|She saw a dolphin!
pps|3|ver|Nós ___ um filme ótimo.|We saw a great film.
pps|4|ver|Eles ___ tudo.|They saw everything.
pps|0|vir|Eu ___ a pé.|I came on foot.
pps|1|vir|Porque é que tu não ___ à festa?|Why didn't you come to the party?
pps|2|vir|Ela ___ de Coimbra de autocarro.|She came from Coimbra by bus.
pps|3|vir|Nós ___ para Portugal em 2024.|We came to Portugal in 2024.
pps|4|vir|Eles ___ ontem à noite.|They came last night.
pps|0|dar|Eu ___ um presente à Maki.|I gave Maki a present.
pps|2|dar|Ele ___ o número dele à Ana.|He gave Ana his number.
pps|4|dar|Eles ___ uma festa enorme.|They threw a huge party.
pps|0|pôr|Onde é que eu ___ o telemóvel?|Where did I put my phone?
pps|2|pôr|Ela ___ o casaco e saiu.|She put on her coat and left.
pps|0|trazer|Eu ___ pastéis de nata.|I brought pastéis de nata.
pps|2|trazer|Ele ___ o vinho.|He brought the wine.
pps|0|sair|Eu ___ do escritório às seis.|I left the office at six.
pps|3|sair|Nós ___ cedo para evitar o trânsito.|We left early to avoid the traffic.
pps|2|sair|O comboio já ___.|The train has already left.
pps|0|ler|Eu ___ esse livro nas férias.|I read that book on holiday.
pps|4|ler|Eles ___ o contrato com atenção.|They read the contract carefully.
pps|2|acontecer|O que é que ___?|What happened?
pps|0|esquecer|Eu ___ o guarda-chuva no táxi.|I left my umbrella in the taxi.
pps|0|conhecer|Eu ___ a Maki em Tóquio.|I met Maki in Tokyo.
pps|1|conseguir|Tu ___ dormir?|Did you manage to sleep?
imp|0|morar|Quando era criança, eu ___ em Tóquio.|When I was a child, I lived in Tokyo.
imp|1|falar|Antigamente tu ___ muito mais.|You used to talk much more.
imp|2|trabalhar|O meu avô ___ no campo.|My grandfather used to work in the fields.
imp|3|jogar|Nós ___ à bola na rua todos os dias.|We used to play football in the street every day.
imp|4|morar|Eles ___ num apartamento pequeno.|They lived in a small flat.
imp|0|andar|Eu ___ de bicicleta para a escola.|I used to cycle to school.
imp|1|gostar|Tu não ___ de peixe quando eras pequeno.|You didn't like fish when you were little.
imp|2|cantar|A minha mãe ___ enquanto cozinhava.|My mother used to sing while she cooked.
imp|3|passar|Skip|Skip
imp|3|nadar|No verão nós ___ no rio.|In summer we used to swim in the river.
imp|4|estudar|Eles ___ juntos à noite.|They used to study together at night.
imp|0|estar|Eu ___ a dormir quando ligaste.|I was sleeping when you called.
imp|1|estar|Onde é que tu ___ ontem às oito?|Where were you yesterday at eight?
imp|2|estar|___ muito frio nessa manhã.|It was very cold that morning.
imp|3|estar|Nós ___ a jantar quando a luz foi abaixo.|We were having dinner when the power went out.
imp|4|estar|Os miúdos ___ cansados.|The kids were tired.
imp|0|chamar|Eu ___ -me Seiichiro, mas todos me ___ Sei.|Skip
imp|0|tomar|Antes eu ___ três cafés por dia.|I used to have three coffees a day.
imp|1|levar|Tu ___ sempre o cão contigo.|You always used to take the dog with you.
imp|2|acordar|Ela ___ às seis todos os dias.|She used to wake up at six every day.
imp|3|cozinhar|Nós ___ juntos ao domingo.|We used to cook together on Sundays.
imp|4|viajar|Eles ___ muito antes de terem filhos.|They travelled a lot before they had kids.
imp|0|comer|Em criança eu ___ muitos doces.|As a child I ate a lot of sweets.
imp|1|beber|Tu ___ leite ao pequeno-almoço?|Did you drink milk at breakfast?
imp|2|chover|Quando saí de casa, ___ muito.|When I left home, it was raining hard.
imp|3|viver|Nessa altura nós ___ em Singapura.|At that time we lived in Singapore.
imp|4|escrever|Eles ___ cartas uns aos outros.|They used to write letters to each other.
imp|0|correr|Eu ___ na praia todas as manhãs.|I used to run on the beach every morning.
imp|1|perder|Tu ___ sempre as chaves.|You were always losing your keys.
imp|2|aprender|Ela ___ piano com a avó.|She was learning piano with her grandmother.
imp|3|vender|Nós ___ legumes na feira.|We used to sell vegetables at the market.
imp|4|compreender|Eles não ___ nada do que eu dizia.|They didn't understand anything I said.
imp|0|dormir|Eu ___ com a janela aberta.|I used to sleep with the window open.
imp|1|abrir|Tu ___ a loja às nove?|Did you open the shop at nine?
imp|2|partir|O comboio ___ às sete em ponto.|The train used to leave at seven sharp.
imp|3|assistir|Nós ___ às novelas com a avó.|We used to watch soap operas with grandma.
imp|4|discutir|Eles ___ por tudo e por nada.|They argued about anything and everything.
imp|0|ouvir|Eu ___ rádio no carro.|I used to listen to the radio in the car.
imp|1|preferir|Tu ___ a praia ou a montanha?|Did you prefer the beach or the mountains?
imp|0|ser|Quando eu ___ pequeno, tinha medo do mar.|When I was little, I was afraid of the sea.
imp|1|ser|Tu ___ muito tímido na escola.|You were very shy at school.
imp|2|ser|___ uma vez um rei...|Once upon a time there was a king...
imp|3|ser|Nós ___ muito amigos.|We were good friends.
imp|4|ser|As casas ___ todas brancas.|The houses were all white.
imp|0|ter|Eu ___ um gato quando era criança.|I had a cat when I was a child.
imp|1|ter|Quantos anos tu ___?|How old were you?
imp|2|ter|A casa ___ um jardim enorme.|The house had a huge garden.
imp|3|ter|Nós não ___ televisão.|We didn't have a TV.
imp|4|ter|Eles ___ medo do escuro.|They were afraid of the dark.
imp|0|ir|Eu ___ à praia todos os verões.|I used to go to the beach every summer.
imp|1|ir|Tu ___ para a escola a pé?|Did you walk to school?
imp|2|ir|Ela ___ à missa ao domingo.|She used to go to Mass on Sundays.
imp|3|ir|Nós ___ sair quando começou a chover.|We were about to go out when it started raining.
imp|4|ir|Eles ___ ao café depois do trabalho.|They used to go to the café after work.
imp|0|fazer|Eu ___ os trabalhos de casa na cozinha.|I used to do my homework in the kitchen.
imp|2|fazer|Nessa altura ___ muito calor.|It was very hot at that time.
imp|3|fazer|Nós ___ piqueniques no parque.|We used to have picnics in the park.
imp|4|fazer|O que é que eles ___ ali?|What were they doing there?
imp|0|dizer|Eu ___ sempre que ia aprender português.|I always said I'd learn Portuguese.
imp|2|dizer|A minha avó ___ que o mar era perigoso.|My grandmother used to say the sea was dangerous.
imp|0|poder|Eu não ___ sair à noite.|I wasn't allowed to go out at night.
imp|1|poder|Tu ___ ajudar-me um bocadinho?|Could you help me a little?
imp|0|querer|Eu ___ um café, se faz favor.|I'd like a coffee, please.
imp|2|querer|Ela ___ ser médica.|She wanted to be a doctor.
imp|4|querer|Eles ___ ficar mais tempo.|They wanted to stay longer.
imp|0|saber|Eu não ___ que tu estavas cá.|I didn't know you were here.
imp|1|saber|Tu ___ que ela é japonesa?|Did you know she's Japanese?
imp|0|ver|Eu ___ desenhos animados todas as manhãs.|I used to watch cartoons every morning.
imp|3|ver|Da nossa casa nós ___ o rio.|From our house we could see the river.
imp|0|vir|Eu ___ para casa quando te vi.|I was coming home when I saw you.
imp|2|vir|O carteiro ___ sempre às dez.|The postman always came at ten.
imp|4|vir|Eles ___ visitar-nos todos os natais.|They used to visit us every Christmas.
imp|0|pôr|Eu ___ sempre os sapatos à porta.|I always used to leave my shoes at the door.
imp|2|pôr|A mãe ___ a mesa enquanto o pai cozinhava.|Mum used to set the table while dad cooked.
imp|4|pôr|Eles ___ a música muito alta.|They used to play music really loud.
imp|0|sair|Eu ___ do trabalho quando começou a chover.|I was leaving work when it started raining.
imp|3|sair|Nós ___ todas as sextas-feiras.|We used to go out every Friday.
imp|0|ler|Eu ___ banda desenhada às escondidas.|I used to read comics in secret.
imp|2|ler|O meu pai ___ o jornal ao pequeno-almoço.|My father used to read the paper at breakfast.
imp|2|dar|A janela ___ para o mar.|The window looked out to sea.
imp|4|trazer|Eles ___ sempre presentes.|They always brought presents.
imp|3|passear|Nós ___ pela praia ao fim da tarde.|We used to walk along the beach in the late afternoon.
imp|1|tocar|Tu ___ piano em criança?|Did you play the piano as a child?
psubj|0|falar|A professora quer que eu ___ mais devagar.|The teacher wants me to speak more slowly.
psubj|1|estudar|É importante que tu ___ todos os dias.|It's important that you study every day.
psubj|2|chegar|Espero que o comboio ___ a horas.|I hope the train arrives on time.
psubj|3|jantar|Talvez nós ___ fora hoje.|Maybe we'll have dinner out tonight.
psubj|4|gostar|Espero que eles ___ do presente.|I hope they like the present.
psubj|0|ficar|Os meus pais querem que eu ___ mais uns dias.|My parents want me to stay a few more days.
psubj|1|ficar|Não é preciso que tu ___ até ao fim.|You don't need to stay until the end.
psubj|2|pagar|Não quero que ele ___ a conta.|I don't want him to pay the bill.
psubj|3|começar|É melhor que nós ___ já.|We'd better start now.
psubj|4|tocar|Espero que eles ___ a minha música favorita.|I hope they play my favourite song.
psubj|0|explicar|Queres que eu ___ outra vez?|Do you want me to explain again?
psubj|1|ligar|Peço-te que me ___ quando chegares.|Please call me when you get there.
psubj|2|almoçar|É pena que ela não ___ connosco.|It's a pity she won't have lunch with us.
psubj|1|tomar|O médico quer que tu ___ este remédio.|The doctor wants you to take this medicine.
psubj|3|apanhar|Talvez nós ___ o comboio das oito.|Maybe we'll catch the eight o'clock train.
psubj|4|ajudar|Duvido que eles ___.|I doubt they'll help.
psubj|0|comer|A minha mãe quer que eu ___ mais legumes.|My mother wants me to eat more vegetables.
psubj|1|beber|Não quero que tu ___ antes de conduzir.|I don't want you to drink before driving.
psubj|2|chover|Espero que não ___ amanhã.|I hope it doesn't rain tomorrow.
psubj|3|aprender|É fundamental que nós ___ a língua.|It's essential that we learn the language.
psubj|4|responder|Talvez eles ___ hoje.|Maybe they'll reply today.
psubj|0|escrever|O chefe quer que eu ___ o relatório.|The boss wants me to write the report.
psubj|1|vender|Não acho que tu ___ a casa por esse preço.|I don't think you'll sell the house for that price.
psubj|2|perder|Tomara que ele não ___ o avião!|I hope he doesn't miss the plane!
psubj|0|abrir|Importa-se que eu ___ a janela?|Do you mind if I open the window?
psubj|1|decidir|É bom que tu ___ depressa.|You'd better decide quickly.
psubj|2|partir|Antes que ele ___, temos de falar.|Before he leaves, we need to talk.
psubj|3|dividir|Proponho que nós ___ a conta.|I suggest we split the bill.
psubj|4|assistir|O professor exige que eles ___ às aulas.|The teacher demands that they attend class.
psubj|0|dormir|O médico recomenda que eu ___ oito horas.|The doctor recommends I sleep eight hours.
psubj|1|ouvir|Quero que tu ___ esta canção.|I want you to listen to this song.
psubj|2|pedir|Não deixes que ela ___ desculpa.|Don't let her apologise.
psubj|3|seguir|É melhor que nós ___ o mapa.|We'd better follow the map.
psubj|4|sentir|Espero que eles se ___ em casa.|I hope they feel at home.
psubj|0|conhecer|Queres que eu ___ os teus pais?|Do you want me to meet your parents?
psubj|1|esquecer|Não quero que tu ___ o passaporte.|I don't want you to forget your passport.
psubj|2|parecer|Embora ___ fácil, não é.|Although it seems easy, it isn't.
psubj|4|conseguir|Espero que eles ___ bilhetes.|I hope they manage to get tickets.
psubj|0|ser|Embora eu ___ estrangeiro, sinto-me em casa.|Although I'm a foreigner, I feel at home.
psubj|1|ser|Espero que tu ___ muito feliz.|I hope you'll be very happy.
psubj|2|ser|Talvez ___ verdade.|Maybe it's true.
psubj|3|ser|É natural que nós ___ diferentes.|It's natural that we're different.
psubj|4|ser|Não acredito que eles ___ irmãos.|I don't believe they're brothers.
psubj|0|estar|Querem que eu ___ lá às nove.|They want me to be there at nine.
psubj|1|estar|Espero que tu ___ melhor.|I hope you're feeling better.
psubj|2|estar|Talvez ela ___ em casa.|Maybe she's at home.
psubj|3|estar|É importante que nós ___ preparados.|It's important that we're prepared.
psubj|4|estar|Duvido que eles ___ prontos.|I doubt they're ready.
psubj|0|ter|É possível que eu ___ de trabalhar no sábado.|I may have to work on Saturday.
psubj|1|ter|Espero que tu ___ boa viagem.|I hope you have a good trip.
psubj|2|ter|Não acho que ele ___ razão.|I don't think he's right.
psubj|3|ter|Talvez nós ___ sorte.|Maybe we'll be lucky.
psubj|4|ter|Espero que eles ___ cuidado.|I hope they're careful.
psubj|0|ir|A Maki quer que eu ___ com ela ao mercado.|Maki wants me to go to the market with her.
psubj|1|ir|É melhor que tu ___ de táxi.|You'd better go by taxi.
psubj|2|ir|Talvez ela ___ à festa.|Maybe she'll go to the party.
psubj|3|ir|Queres que nós ___ contigo?|Do you want us to go with you?
psubj|4|ir|Não quero que eles ___ sozinhos.|I don't want them to go alone.
psubj|0|fazer|O que queres que eu ___?|What do you want me to do?
psubj|1|fazer|É preciso que tu ___ a reserva hoje.|You need to make the booking today.
psubj|2|fazer|Espero que ___ sol no fim de semana.|I hope it's sunny at the weekend.
psubj|3|fazer|Sugiro que nós ___ uma pausa.|I suggest we take a break.
psubj|4|fazer|Não deixes que eles ___ barulho.|Don't let them make noise.
psubj|0|dizer|Não queres que eu ___ nada?|You don't want me to say anything?
psubj|1|dizer|Espero que tu me ___ a verdade.|I hope you'll tell me the truth.
psubj|4|dizer|Por muito que eles ___, não acredito.|Whatever they say, I don't believe it.
psubj|0|poder|Espero que eu ___ ir.|I hope I can go.
psubj|1|poder|Talvez tu ___ ajudar-me.|Maybe you can help me.
psubj|4|poder|Não creio que eles ___ vir.|I don't think they can come.
psubj|0|querer|Mesmo que eu não ___, tenho de ir.|Even if I don't want to, I have to go.
psubj|1|querer|Podes vir quando ___.|You can come whenever you want. (Skip)
psubj|0|saber|Não há ninguém que ___ a resposta.|Skip
psubj|1|saber|É importante que tu ___ isto.|It's important that you know this.
psubj|2|saber|Duvido que ele ___ nadar.|I doubt he can swim.
psubj|4|saber|Não quero que eles ___ do segredo.|I don't want them to know about the secret.
psubj|0|ver|Queres que eu ___ o que se passa?|Do you want me to see what's going on?
psubj|1|ver|Espero que tu ___ o pôr do sol.|I hope you see the sunset.
psubj|3|ver|Talvez nós ___ golfinhos.|Maybe we'll see dolphins.
psubj|0|vir|Queres que eu ___ mais cedo?|Do you want me to come earlier?
psubj|1|vir|Espero que tu ___ à festa.|I hope you come to the party.
psubj|2|vir|Talvez ela ___ amanhã.|Maybe she'll come tomorrow.
psubj|4|vir|Duvido que eles ___ a tempo.|I doubt they'll come on time.
psubj|0|dar|Queres que eu te ___ boleia?|Do you want me to give you a lift?
psubj|1|dar|Espero que tu me ___ notícias.|I hope you'll give me news.
psubj|2|dar|Tomara que ___ tempo!|I hope there's enough time!
psubj|4|dar|Espero que eles nos ___ desconto.|I hope they give us a discount.
psubj|0|pôr|Onde queres que eu ___ as malas?|Where do you want me to put the suitcases?
psubj|1|pôr|É melhor que tu ___ um casaco.|You'd better put on a coat.
psubj|0|trazer|Queres que eu ___ alguma coisa?|Do you want me to bring anything?
psubj|4|trazer|Espero que eles ___ as crianças.|I hope they bring the kids.
psubj|0|sair|A minha mulher não quer que eu ___ sem casaco.|My wife doesn't want me to go out without a coat.
psubj|1|sair|É melhor que tu ___ já.|You'd better leave now.
psubj|0|ler|Queres que eu ___ em voz alta?|Do you want me to read aloud?
psubj|1|ler|Recomendo que tu ___ este livro.|I recommend you read this book.
psubj|2|acontecer|Aconteça o que ___, estou contigo.|Skip
psubj|2|acontecer|Espero que não ___ nada de mal.|I hope nothing bad happens.
psubj|3|passear|Proponho que nós ___ pela marginal.|I suggest we walk along the seafront.
psubj|1|proteger|É importante que tu ___ a pele.|It's important that you protect your skin.
isubj|0|ser|Se eu ___ rico, comprava uma casa na praia.|If I were rich, I'd buy a house on the beach.
isubj|1|ser|Se tu ___ eu, o que fazias?|If you were me, what would you do?
isubj|2|ser|Se ___ mais barato, comprava.|If it were cheaper, I'd buy it.
isubj|3|ser|Se nós ___ mais novos, íamos.|If we were younger, we'd go.
isubj|4|ser|Falam como se ___ especialistas.|They talk as if they were experts.
isubj|0|ter|Se eu ___ tempo, aprendia a tocar guitarra.|If I had time, I'd learn to play the guitar.
isubj|1|ter|Se tu ___ cuidado, não acontecia isto.|If you were careful, this wouldn't happen.
isubj|2|ter|Se ela ___ carro, vinha connosco.|If she had a car, she'd come with us.
isubj|3|ter|Se nós ___ um jardim, tínhamos um cão.|If we had a garden, we'd have a dog.
isubj|4|ter|Se eles ___ dinheiro, viajavam mais.|If they had money, they'd travel more.
isubj|0|estar|Se eu ___ em Lisboa, ia contigo.|If I were in Lisbon, I'd go with you.
isubj|1|estar|Se tu ___ cansado, dizias-me?|If you were tired, would you tell me?
isubj|2|estar|Se ___ bom tempo, íamos à praia.|If the weather were good, we'd go to the beach.
isubj|3|estar|Se nós ___ de férias, dormíamos até tarde.|If we were on holiday, we'd sleep in.
isubj|4|estar|Se eles ___ cá, era mais divertido.|If they were here, it would be more fun.
isubj|0|ir|Se eu ___ a Tóquio, visitava os meus pais.|If I went to Tokyo, I'd visit my parents.
isubj|1|ir|Queria que tu ___ comigo.|I wanted you to go with me.
isubj|2|ir|Era melhor que ele ___ de comboio.|It would be better if he went by train.
isubj|3|ir|Se nós ___ de carro, chegávamos mais cedo.|If we went by car, we'd arrive earlier.
isubj|4|ir|Pedi-lhes que ___ embora.|I asked them to leave.
isubj|0|fazer|Se eu ___ isso, ficava arrependido.|If I did that, I'd regret it.
isubj|1|fazer|Pedi que tu ___ a reserva.|I asked you to make the booking.
isubj|2|fazer|Se ___ sol, íamos surfar.|If it were sunny, we'd go surfing.
isubj|3|fazer|E se nós ___ uma festa?|What if we threw a party?
isubj|4|fazer|Queria que eles ___ menos barulho.|I wished they made less noise.
isubj|0|poder|Se eu ___, ficava mais uma semana.|If I could, I'd stay another week.
isubj|1|poder|Se tu ___ ajudar-me, agradecia.|If you could help me, I'd be grateful.
isubj|2|poder|Se ela ___ vir, vinha.|If she could come, she would.
isubj|3|poder|Se nós ___ escolher, morávamos no Algarve.|If we could choose, we'd live in the Algarve.
isubj|4|poder|Se eles ___, ajudavam.|If they could, they'd help.
isubj|0|querer|Se eu ___, podia ir hoje.|If I wanted, I could go today.
isubj|1|querer|Se tu ___, podíamos ir juntos.|If you wanted, we could go together.
isubj|2|querer|Se ela ___, ficava cá.|If she wanted, she'd stay here.
isubj|3|querer|Se nós ___ mesmo, conseguíamos.|If we really wanted to, we'd manage.
isubj|4|querer|Se eles ___ vir, eram bem-vindos.|If they wanted to come, they'd be welcome.
isubj|0|saber|Se eu ___ a resposta, dizia-te.|If I knew the answer, I'd tell you.
isubj|1|saber|Se tu ___ o que eu sei...|If you knew what I know...
isubj|2|saber|Se ela ___ nadar, ia ao mar.|If she could swim, she'd go in the sea.
isubj|3|saber|Se nós ___ cozinhar, não comíamos fora.|If we knew how to cook, we wouldn't eat out.
isubj|4|saber|Se eles ___, ficavam furiosos.|If they knew, they'd be furious.
isubj|0|dizer|Se eu te ___ a verdade, não acreditavas.|If I told you the truth, you wouldn't believe it.
isubj|1|dizer|Preferia que tu me ___ antes.|I'd have preferred you to tell me beforehand.
isubj|4|dizer|Pedi que eles não ___ nada.|I asked them not to say anything.
isubj|0|vir|Gostava que tu ___ ao Japão comigo.|Skip
isubj|1|vir|Gostava que tu ___ ao Japão comigo.|I'd love you to come to Japan with me.
isubj|2|vir|Se ela ___ cedo, jantávamos juntos.|If she came early, we'd have dinner together.
isubj|3|vir|Pediram que nós ___ mais tarde.|They asked us to come later.
isubj|4|vir|Se eles ___ no verão, íamos à praia.|If they came in summer, we'd go to the beach.
isubj|0|ver|Se eu ___ o ladrão, chamava a polícia.|If I saw the thief, I'd call the police.
isubj|1|ver|Se tu ___ a vista daqui!|If only you could see the view from here!
isubj|3|ver|Se nós ___ um golfinho, era incrível.|If we saw a dolphin, it would be amazing.
isubj|0|dar|Se eu te ___ o meu número, ligavas-me?|If I gave you my number, would you call me?
isubj|2|dar|Se ele me ___ uma oportunidade...|If he gave me a chance...
isubj|3|dar|Se nós ___ uma festa, vinhas?|If we threw a party, would you come?
isubj|0|pôr|Se eu ___ mais sal, ficava melhor.|If I added more salt, it would be better.
isubj|1|pôr|Pedi que tu ___ a mesa.|I asked you to set the table.
isubj|0|trazer|Se eu ___ vinho, bebias?|If I brought wine, would you drink some?
isubj|4|trazer|Pedi-lhes que ___ guarda-chuvas.|I asked them to bring umbrellas.
isubj|0|falar|Se eu ___ melhor português, percebia as séries.|If I spoke better Portuguese, I'd understand the series.
isubj|1|falar|Era bom que tu ___ com ele.|It would be good if you talked to him.
isubj|2|chegar|Se o comboio ___ a horas, era um milagre.|If the train arrived on time, it'd be a miracle.
isubj|3|morar|Se nós ___ no Porto, víamo-nos mais.|If we lived in Porto, we'd see each other more.
isubj|4|estudar|O professor queria que eles ___ mais.|The teacher wanted them to study more.
isubj|0|ganhar|Skip|Skip
isubj|0|comprar|Se eu ___ esta casa, mudava a cozinha.|If I bought this house, I'd redo the kitchen.
isubj|1|trabalhar|Se tu ___ menos, eras mais feliz.|If you worked less, you'd be happier.
isubj|2|ficar|Gostava que ela ___ mais uns dias.|I'd like her to stay a few more days.
isubj|3|viajar|Se nós ___ mais, aprendíamos mais.|If we travelled more, we'd learn more.
isubj|4|chegar|Era melhor que eles ___ cedo.|It would be better if they arrived early.
isubj|0|comer|Se eu ___ isso tudo, ficava mal disposto.|If I ate all that, I'd feel sick.
isubj|1|beber|Se tu ___ menos café, dormias melhor.|If you drank less coffee, you'd sleep better.
isubj|2|chover|Se ___, ficávamos em casa.|If it rained, we'd stay home.
isubj|3|vender|Se nós ___ o carro, poupávamos dinheiro.|If we sold the car, we'd save money.
isubj|4|aprender|Queria que eles ___ japonês.|I wanted them to learn Japanese.
isubj|0|viver|Se eu ___ no campo, tinha galinhas.|If I lived in the countryside, I'd keep chickens.
isubj|1|abrir|Pedi que tu ___ a janela.|I asked you to open the window.
isubj|2|decidir|Era bom que ela ___ hoje.|It would be good if she decided today.
isubj|3|partir|Se nós ___ agora, chegávamos a tempo.|If we left now, we'd get there on time.
isubj|4|insistir|Se eles ___, eu ia.|If they insisted, I'd go.
isubj|0|dormir|Se eu ___ mais, estava menos cansado.|If I slept more, I'd be less tired.
isubj|1|ouvir|Se tu ___ esta música, adoravas.|If you heard this music, you'd love it.
isubj|2|pedir|Se ela me ___ ajuda, ajudava-a.|If she asked me for help, I'd help her.
isubj|3|sair|Se nós ___ mais cedo, evitávamos o trânsito.|If we left earlier, we'd avoid the traffic.
isubj|4|sair|Os pais não queriam que eles ___ à noite.|Their parents didn't want them to go out at night.
isubj|0|ler|Se eu ___ mais, escrevia melhor.|If I read more, I'd write better.
isubj|1|conhecer|Se tu a ___, gostavas dela.|If you knew her, you'd like her.
isubj|0|conseguir|Se eu ___, mudava-me já para cá.|If I could manage it, I'd move here right away.
isubj|1|pagar|Era justo que tu ___ metade.|It would be fair if you paid half.
isubj|3|começar|Era melhor que nós ___ amanhã.|It would be better if we started tomorrow.
fsubj|0|ser|Quando eu ___ velho, quero viver junto ao mar.|When I'm old, I want to live by the sea.
fsubj|1|ser|Se tu ___ a Lisboa, avisa-me.|Skip
fsubj|2|ser|Se ___ possível, chego mais cedo.|If it's possible, I'll arrive earlier.
fsubj|3|ser|Quando nós ___ reformados, viajamos mais.|When we're retired, we'll travel more.
fsubj|4|ser|Se eles ___ simpáticos, convido-os.|If they're nice, I'll invite them.
fsubj|0|ir|Se eu ___ ao supermercado, compro pão.|If I go to the supermarket, I'll buy bread.
fsubj|1|ir|Quando tu ___ a Lisboa, avisa-me.|When you go to Lisbon, let me know.
fsubj|2|ir|Se ela ___, eu também vou.|If she goes, I'll go too.
fsubj|3|ir|Se nós ___ de carro, levamos o cão.|If we go by car, we'll take the dog.
fsubj|4|ir|Quando eles ___ embora, arrumamos a casa.|When they leave, we'll tidy the house.
fsubj|0|ter|Quando eu ___ tempo, ligo-te.|When I have time, I'll call you.
fsubj|1|ter|Se tu ___ dúvidas, pergunta.|If you have questions, ask.
fsubj|2|ter|Se ele ___ fome, há sopa.|If he's hungry, there's soup.
fsubj|3|ter|Quando nós ___ dinheiro, compramos um barco.|When we have money, we'll buy a boat.
fsubj|4|ter|Se eles ___ problemas, ajudo.|If they have problems, I'll help.
fsubj|0|estar|Quando eu ___ pronto, digo-te.|When I'm ready, I'll tell you.
fsubj|1|estar|Se tu ___ cansado, descansa.|If you're tired, rest.
fsubj|2|estar|Se ___ bom tempo, vamos à praia.|If the weather's good, we'll go to the beach.
fsubj|3|estar|Quando nós ___ em Tóquio, comemos sushi todos os dias.|When we're in Tokyo, we'll eat sushi every day.
fsubj|4|estar|Se eles ___ em casa, passamos por lá.|If they're at home, we'll drop by.
fsubj|0|fazer|Quando eu ___ anos, dou uma festa.|When it's my birthday, I'll throw a party.
fsubj|1|fazer|Se tu ___ isso, arrependes-te.|If you do that, you'll regret it.
fsubj|2|fazer|Se ___ sol amanhã, vamos surfar.|If it's sunny tomorrow, we'll go surfing.
fsubj|3|fazer|Se nós ___ as malas hoje, saímos cedo.|If we pack today, we'll leave early.
fsubj|4|fazer|Faz como eles ___.|Do as they do.
fsubj|0|poder|Se eu ___, vou ao teu concerto.|If I can, I'll go to your concert.
fsubj|1|poder|Quando tu ___, liga-me.|When you can, call me.
fsubj|2|poder|Se ela ___ vir, ótimo.|If she can come, great.
fsubj|3|poder|Se nós ___, ficamos mais um dia.|If we can, we'll stay another day.
fsubj|4|poder|Assim que eles ___, mandam notícias.|As soon as they can, they'll send news.
fsubj|0|querer|Se eu ___, posso trabalhar de casa.|If I want, I can work from home.
fsubj|1|querer|Podes vir quando ___.|You can come whenever you want.
fsubj|2|querer|Se ela ___, pode ficar cá.|If she wants, she can stay here.
fsubj|3|querer|Se nós ___, jantamos fora.|If we want, we'll eat out.
fsubj|4|querer|Se eles ___ vir, são bem-vindos.|If they want to come, they're welcome.
fsubj|0|saber|Quando eu ___ o resultado, aviso-te.|When I know the result, I'll let you know.
fsubj|1|saber|Se tu ___ alguma coisa, diz-me.|If you hear anything, tell me.
fsubj|2|saber|Se ela ___ disto, fica furiosa.|If she finds out about this, she'll be furious.
fsubj|4|saber|Quando eles ___ a notícia, vão ficar contentes.|When they hear the news, they'll be happy.
fsubj|0|vir|Se eu ___ a Lisboa, fico em tua casa.|If I come to Lisbon, I'll stay at your place.
fsubj|1|vir|Quando tu ___ cá, mostro-te a cidade.|When you come here, I'll show you the city.
fsubj|2|vir|Se ela ___, faço um bolo.|If she comes, I'll make a cake.
fsubj|3|vir|Quando nós ___ no verão, vamos aos Açores.|When we come in summer, we'll go to the Azores.
fsubj|4|vir|Se eles ___ amanhã, jantamos juntos.|If they come tomorrow, we'll have dinner together.
fsubj|0|ver|Se eu ___ o Pedro, dou-lhe o recado.|If I see Pedro, I'll give him the message.
fsubj|1|ver|Quando tu ___ o mar, vais perceber.|When you see the sea, you'll understand.
fsubj|3|ver|Se nós ___ golfinhos, tiramos fotos.|If we see dolphins, we'll take photos.
fsubj|4|ver|Quando eles ___ a casa, vão adorar.|When they see the house, they'll love it.
fsubj|0|dar|Se eu ___ com as chaves, ligo-te.|If I find the keys, I'll call you.
fsubj|1|dar|Se tu ___ boleia ao João, agradeço.|If you give João a lift, I'll be grateful.
fsubj|2|dar|Se ___ tempo, passamos pelo mercado.|If there's time, we'll stop at the market.
fsubj|4|dar|Se eles ___ desconto, compro dois.|If they give a discount, I'll buy two.
fsubj|0|pôr|Se eu ___ o despertador, acordo a horas.|If I set the alarm, I'll wake up on time.
fsubj|1|pôr|Se tu ___ mais sal, fica salgado.|If you add more salt, it'll be too salty.
fsubj|0|dizer|Se eu ___ que sim, vens?|If I say yes, will you come?
fsubj|1|dizer|Faço o que tu ___.|I'll do whatever you say.
fsubj|4|dizer|Se eles ___ que não, paciência.|If they say no, too bad.
fsubj|0|trazer|Se eu ___ o vinho, tu trazes a sobremesa.|If I bring the wine, you bring dessert.
fsubj|0|falar|Quando eu ___ fluentemente, faço uma festa.|When I speak fluently, I'll throw a party.
fsubj|1|chegar|Quando tu ___, manda mensagem.|When you arrive, send a message.
fsubj|2|precisar|Se ele ___ de ajuda, liga.|If he needs help, he'll call.
fsubj|3|acabar|Quando nós ___, vamos tomar um café.|When we finish, we'll go for a coffee.
fsubj|4|chegar|Assim que eles ___, começamos.|As soon as they arrive, we'll start.
fsubj|0|ganhar|Skip|Skip
fsubj|0|comprar|Se eu ___ a casa, faço obras.|If I buy the house, I'll renovate.
fsubj|1|ficar|Se tu ___ cá, mostro-te Sintra.|If you stay here, I'll show you Sintra.
fsubj|2|ligar|Se ela ___, diz que estou a dormir.|If she calls, say I'm sleeping.
fsubj|3|jantar|Quando nós ___, vemos o filme.|When we've had dinner, we'll watch the film.
fsubj|4|gostar|Se eles ___ do apartamento, ficam com ele.|If they like the flat, they'll take it.
fsubj|0|comer|Quando eu ___, saio.|When I've eaten, I'll go out.
fsubj|1|beber|Se tu ___, não conduzas.|If you drink, don't drive.
fsubj|2|chover|Se ___, ficamos em casa.|If it rains, we'll stay at home.
fsubj|3|vender|Se nós ___ o carro, compramos bicicletas.|If we sell the car, we'll buy bikes.
fsubj|4|aprender|Quando eles ___ a nadar, vamos ao mar.|When they learn to swim, we'll go into the sea.
fsubj|0|receber|Assim que eu ___ o dinheiro, pago-te.|As soon as I get the money, I'll pay you.
fsubj|1|perder|Se tu ___ o comboio, apanha o próximo.|If you miss the train, catch the next one.
fsubj|0|abrir|Quando eu ___ a loja, mando-te uma foto.|When I open the shop, I'll send you a photo.
fsubj|1|decidir|Quando tu ___, diz-me.|When you decide, tell me.
fsubj|2|partir|Quando ele ___, vou sentir falta dele.|When he leaves, I'll miss him.
fsubj|3|conseguir|Se nós ___ bilhetes, vamos ao concerto.|If we get tickets, we'll go to the concert.
fsubj|4|insistir|Se eles ___, fico mais um bocado.|If they insist, I'll stay a bit longer.
fsubj|0|sair|Quando eu ___ do trabalho, passo por aí.|When I leave work, I'll drop by.
fsubj|1|sair|Se tu ___ à noite, leva um casaco.|If you go out tonight, take a coat.
fsubj|4|sair|Quando eles ___, fechamos a porta.|When they leave, we'll lock the door.
fsubj|0|ler|Quando eu ___ o livro, empresto-to.|When I've read the book, I'll lend it to you.
fsubj|1|ouvir|Se tu ___ algum barulho, acorda-me.|If you hear any noise, wake me up.
fsubj|2|pedir|Se ela ___ ajuda, ajudamos.|If she asks for help, we'll help.
fsubj|0|dormir|Se eu ___ bem, acordo bem-disposto.|If I sleep well, I wake up in a good mood.
fsubj|3|seguir|Se nós ___ esta estrada, chegamos à praia.|If we follow this road, we'll reach the beach.
fsubj|3|começar|Se nós ___ agora, acabamos antes do jantar.|If we start now, we'll finish before dinner.
fsubj|1|pagar|Se tu ___ com cartão, há desconto.|If you pay by card, there's a discount.
`;

/** Stable id from content, so progress survives edits to other lines. */
export function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36);
}

function parse(raw) {
  return raw
    .trim()
    .split("\n")
    .map((line) => line.split("|"))
    .filter((f) => f.length === 5 && !f.join("|").includes("Skip"))
    .map(([t, p, v, s, en]) => ({ id: "b" + hash(`${t}|${p}|${v}|${s}`), t, p: Number(p), v, s, en }));
}

export const SENTENCES = parse(RAW);
