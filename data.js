/* ================= INNHOLD: LINJE 5 ================= */
const SPILLERE={
 pacho:{navn:'Willian Pacho',land:'Ecuador',flagg:'ec',klubb:'PSG',posisjon:'Midtstopper',kortpos:'MS',nummer:'51',fot:'Venstre',farger:['#0b2a5b','#da291c'],hud:2,har:0,
  celler:[['CL','2','Champions League-titler'],['LIGUE 1','2','Seriemester i Frankrike'],['BELGIA','1','Seriemester i Belgia'],['NR','51','Draktnummer'],['FOT','V','Venstre fot'],['LAND','ECU','Ecuador']],
  kraft:'Disiplin',kraftTekst:'Læreren hans: «Mange har mer talent. Men de har ikke disiplin.»'},
 king:{navn:'Joshua King',land:'Norge',flagg:'no',klubb:'Romsås IL',posisjon:'Spiss',kortpos:'SP',nummer:'',fot:'',farger:['#7a1020','#f2c14e'],hud:1,har:1,
  celler:[['START','ROM','Startet i Romsås IL'],['PL-MÅL','16','Mål i Premier League 2016–2017'],['UTD','16','Alder da han flyttet til Manchester United'],['FØDT','1992','Født i 1992'],['POS','SP','Spiss'],['LAND','NOR','Norge']],
  kraft:'Aldri gi opp',kraftTekst:'Fikk nesten ikke spille i Manchester United. Ble likevel stjerne i Premier League.'},
 nuno:{navn:'Nuno Mendes',land:'Portugal',flagg:'pt',klubb:'PSG',posisjon:'Venstreback',kortpos:'VB',nummer:'25',fot:'Venstre',farger:['#0b2a5b','#da291c'],hud:2,har:0,
  celler:[['CL','2','Champions League-titler'],['LIGUE 1','5','Seriemester i Frankrike'],['NATIONS','1','Nations League med Portugal'],['NR','25','Draktnummer'],['FOT','V','Venstre fot'],['LAND','POR','Portugal']],
  kraft:'Fart',kraftTekst:'Treneren kaller ham «et fly».'}
};

const STASJONER=[
/* ---------- 1 STOVNER ---------- */
{id:'stovner',navn:'Stovner',tittel:'Drømmen',dag:'Tirsdag',min:40,
 plan:['Lag ditt eget spillerkort','4 nye ord','To sannheter om å bli proff','Skriv om drømmen din'],
 steg:[
 {k:'stovner-01',type:'les',bilde:'stovner',tittel:'Hei!',t:`Velkommen til Fotballskolen.
Jeg har hørt at du vil bli like god som Willian Pacho.
Du er midtstopper. Akkurat som ham.
Her skal du finne ut hva som skal til for å bli proff.`},
 {k:'stovner-02',type:'les',bilde:'linje',tittel:'Reisen din',t:`Du skal reise med linje 5.
Reisen starter her på Stovner. Hver stasjon har en ny historie og nye oppgaver.
Endestasjonen er Paris. Der spiller Willian.
Du må gjøre ferdig én stasjon før du kan reise videre.`},
 {k:'stovner-03',type:'lagkort'},
 {k:'stovner-04',type:'ord',ord:[['drøm','Noe du ønsker deg veldig mye.'],['talent','At du er flink til noe nesten av deg selv.'],['disiplin','At du gjør jobben, også når du ikke har lyst.'],['plan B','En reserveplan. Den bruker du hvis plan A ikke går.']]},
 {k:'stovner-05',type:'les',tittel:'To sannheter',t:`Nå får du to sannheter om å bli proff.
Den første er tøff.
Den andre gir håp.`},
 {k:'stovner-06',type:'gjett',q:'Tenk deg 100 unge talenter i en stor klubb. Hvor mange av dem spiller på toppnivå ti år senere?',a:['50','20','4']},
 {k:'stovner-07',type:'odds'},
 {k:'stovner-08',type:'les',bilde:'jord',tittel:'Sannhet nummer 2: Noen klarer det',t:`Willian vokste opp i en fattig by i Ecuador. Han spilte fotball på en bane av jord.
Joshua King vokste opp på Romsås. Det er bare to stopp fra Stovner med linje 5.
Begge ble proffer.`},
 {k:'stovner-09',type:'les',tag:'EKTE HISTORIE',tittel:'Hva var forskjellen?',t:`Læreren til Willian husker ham godt. Han sa:
«Mange gutter har talent. Noen har mer talent enn Willian. Men de har ikke disiplin.»
Talent får du. Disiplin kan du trene på. Hver eneste dag.
Det er det denne reisen handler om.`},
 {k:'stovner-10',type:'mc',q:'Hva sa læreren var forskjellen på Willian og de andre?',a:['Han hadde dyre fotballsko','Han hadde disiplin','Han var heldig'],r:1,forkl:'Disiplin betyr at du gjør jobben, også når du ikke har lyst.'},
 {k:'stovner-11',type:'mc',q:'Hvor mange av 100 talenter kom til toppnivået i studien?',a:['4','40','90'],r:0,forkl:'Bare 4 av 100. Derfor trenger alle både disiplin og en plan B.'},
 {k:'stovner-12',type:'skriv',id:'drom',q:'Hva er drømmen din?',start:'Drømmen min er å ',chips:['bli proff','spille i PSG','spille for landslaget','bli den beste midtstopperen'],min:4},
 {k:'stovner-13',type:'skriv',id:'tjue',q:'Tenk deg at du er 20 år. Alt har gått bra. Hva gjør du da?',start:'Når jeg er 20 år, ',chips:['spiller jeg fotball','trener jeg hver dag','bor jeg i','har jeg en god jobb'],min:6}
 ]},
/* ---------- 2 ROMMEN ---------- */
{id:'rommen',navn:'Rommen',tittel:'Willian, del 1',dag:'Tirsdag',min:40,
 plan:['Åpne samlekortet til Willian','4 nye ord','Les om Willian som barn','Svar på 3 spørsmål','Skriv'],
 steg:[
 {k:'rommen-01',type:'kort',spiller:'pacho'},
 {k:'rommen-02',type:'ord',ord:[['Ecuador','Et land i Sør-Amerika.'],['prøvespill','Når du trener med en klubb for å vise hva du kan.'],['rektor','Sjefen på en skole.'],['takknemlig','Når du er glad for at noen hjalp deg.']]},
 {k:'rommen-03',type:'les',bilde:'jord',tittel:'Gata i Quinindé',t:`Willian Pacho ble født i 2001. Han vokste opp i byen Quinindé i Ecuador.
Husene i gata var små. Mange hadde tak av blikk.
Mammaen hans vasket klær i elva.
Willian spilte fotball på en bane av jord. Det var ikke kunstgress der.`},
 {k:'rommen-04',type:'gjett',q:'Hva tror du Willian ville bli da han var liten?',a:['Fotballproff','Sjømann eller politi','Lærer']},
 {k:'rommen-05',type:'les',tittel:'Ikke fotball først',t:`Han ville bli sjømann eller politi! Han likte uniformer.
Men han elsket fotball enda mer. Han spilte i gata nesten hver ettermiddag.
Da han var 12 år, begynte han i klubben Huracán i hjembyen.`},
 {k:'rommen-06',type:'les',tag:'EKTE HISTORIE',tittel:'Eleven Willian',t:`Willian likte ikke å skrive. Han var ikke den flinkeste eleven.
Men læreren hans sier at han var høflig, snill og jobbet hardt.
Han havnet ikke i trøbbel.
Og han drømte om fotball hele tiden.`},
 {k:'rommen-07',type:'les',bilde:'klasse',tittel:'Rektoren som sa ja',t:`Da Willian var 13 år, kom en stor klubb til en by i nærheten. Klubben het Independiente del Valle. De skulle se etter talenter.
Men det var skoledag. Willian måtte ha fri for å dra.
Søsteren hans gikk til skolen og spurte rektoren.`},
 {k:'rommen-08',type:'gjett',q:'Hva tror du skolen sa?',a:['Alle lærerne sa ja','Noen lærere sa nei, men rektoren sa ja','Willian dro uten å spørre']},
 {k:'rommen-09',type:'les',tittel:'Han fikk sjansen',t:`Noen av lærerne var redde for at Willian skulle gå glipp av skolen. Men rektoren sa ja. Han trodde på Willian.
Willian dro på prøvespill. Han var stor, sterk og rask. Klubben ville ha ham.
Skolen sendte papirene hans videre. Da kunne han fortsette på skolen, selv om han flyttet.
Willian har sagt at han skylder skolen mye.`},
 {k:'rommen-10',type:'les',tittel:'Et nei',t:`Men veien var ikke rett fram.
Da Willian var 15 år, prøvespilte han for Liga de Quito. Det er en av de største klubbene i Ecuador.
De sa nei. Willian var skuffet. Men han ga ikke opp.
Noen måneder senere startet han i Independiente del Valle. Han flyttet hjemmefra.`},
 {k:'rommen-11',type:'les',bilde:'klasse',tittel:'En skole i klubben',t:`Independiente del Valle har sin egen skole. Alle de unge spillerne må gå på skolen.
Klubben vet at ikke alle blir proffer.
Men skolen hjelper også dem som blir proffer. En proff må forstå kontrakter, lære språk og ta smarte valg.`},
 {k:'rommen-12',type:'mc',q:'Hvem sa ja til at Willian fikk fri for å prøvespille?',a:['Rektoren','Politiet','Ingen'],r:0,forkl:'Rektoren trodde på Willian.'},
 {k:'rommen-13',type:'mc',q:'Hva skjedde da Willian prøvespilte for Liga de Quito?',a:['De sa nei','Han ble kaptein','Han scoret tre mål'],r:0,forkl:'De sa nei. Men Willian ga ikke opp.'},
 {k:'rommen-14',type:'mc',q:'Hvorfor må spillerne i klubben gå på skole?',a:['Fordi det er gøy med lekser','Fordi ikke alle blir proffer, og proffer trenger også skole','Fordi treneren er lærer'],r:1,forkl:'Skolen er plan B. Og plan A trenger skolen også.'},
 {k:'rommen-15',type:'skriv',id:'troren',q:'Rektoren trodde på Willian. Hvem tror på deg?',start:'En som tror på meg, er ',chips:['læreren min','treneren min','en venn','familien min'],min:5,valgfri:true}
 ]},
/* ---------- 3 ROMSÅS ---------- */
{id:'romsas',navn:'Romsås',tittel:'Gutten fra Romsås',dag:'Tirsdag',min:35,
 plan:['Åpne samlekortet til Joshua King','4 nye ord','Les om en proff fra nabolaget','Svar på 3 spørsmål','Skriv'],
 steg:[
 {k:'romsas-01',type:'kort',spiller:'king'},
 {k:'romsas-02',type:'ord',ord:[['Premier League','Den øverste ligaen i England.'],['landslag','Laget som spiller for hele landet.'],['A-lag','Det beste laget i en klubb. Ikke juniorlaget.'],['gi tilbake','Å hjelpe andre, slik noen hjalp deg.']]},
 {k:'romsas-03',type:'les',bilde:'linje',tittel:'To stopp unna',t:`Joshua King er født i 1992. Han vokste opp på Romsås.
Fra Stovner tar du linje 5. Først Rommen. Så Romsås. Bare to stopp.
Joshua begynte i Romsås IL da han var seks år.`},
 {k:'romsas-04',type:'gjett',q:'Joshua var veldig god. Hvilken klubb tror du ville ha ham da han var 15 år?',a:['Vålerenga','Manchester United','Begge to']},
 {k:'romsas-05',type:'les',tittel:'Til England',t:`Begge to!
Først gikk han til Vålerenga. Så ville Manchester United ha ham. Chelsea ville også se på ham.
Joshua valgte United. Da han var 16 år, flyttet han til England. Mammaen hans ble med.`},
 {k:'romsas-06',type:'gjett',q:'Ble Joshua en stjerne i Manchester United?',a:['Ja, med en gang','Nei, det gikk ikke']},
 {k:'romsas-07',type:'les',tittel:'Det gikk ikke',t:`Nei. Han spilte bare to kamper for A-laget i United.
Det var tungt. Drømmen var å slå gjennom i den store klubben.
Mange ville gitt opp. Joshua jobbet videre. Han spilte for andre klubber i England.`},
 {k:'romsas-08',type:'les',bilde:'stadion',tittel:'Stjerne i Premier League',t:`I 2015 kom Joshua til Bournemouth. Treneren der krevde full innsats på hver eneste trening.
Sesongen 2016–2017 scoret Joshua 16 mål i Premier League.
Han har også spilt mange kamper for Norges landslag.`},
 {k:'romsas-09',type:'les',bilde:'stovner',tag:'EKTE HISTORIE',tittel:'Tilbake på Stovner',t:`I 2021 kom Joshua tilbake. Han holdt en gratis fotballskole på Stovner. 200 barn var med.
Joshua mener at alle barn skal få spille, også de som ikke har mye penger.
Han ville at flere skal få sjansen til å nå drømmene sine.`},
 {k:'romsas-10',type:'mc',q:'Hvor vokste Joshua King opp?',a:['Romsås','Bergen','London'],r:0,forkl:'Romsås. To stopp fra Stovner.'},
 {k:'romsas-11',type:'mc',q:'Hvor mange kamper spilte han for A-laget i Manchester United?',a:['200','To','Ingen'],r:1,forkl:'Bare to. Men han ga ikke opp.'},
 {k:'romsas-12',type:'mc',q:'Hvor mange mål scoret han i Premier League i 2016–2017?',a:['1','16','60'],r:1,forkl:'16 mål. Etter mange år med hard jobb.'},
 {k:'romsas-13',type:'skriv',id:'king',q:'Joshua ble ikke stjerne i United. Hva gjorde han da?',start:'Han ',chips:['ga ikke opp','jobbet videre','byttet klubb','trente hardt'],min:4},
 {k:'romsas-14',type:'skriv',id:'king2',q:'Tenk deg at du er Joshua. Hva ville du sagt til en 13-åring på Stovner?',start:'Jeg ville sagt: ',chips:['Ikke gi opp','Gå på trening','Hør på treneren','Ta skolen på alvor'],min:5}
 ]},
/* ---------- 4 GRORUD ---------- */
{id:'grorud',navn:'Grorud',tittel:'Nuno Mendes',dag:'Onsdag',min:50,
 plan:['Åpne samlekortet til Nuno','4 nye ord','Se to filmer','Les om Nuno','Svar på spørsmål'],
 steg:[
 {k:'grorud-01',type:'kort',spiller:'nuno'},
 {k:'grorud-02',type:'ord',ord:[['speider','En som leter etter unge talenter for en klubb.'],['akademi','En fotballskole i en stor klubb.'],['back','En forsvarer ute på siden. Vi sier «bekk».'],['skade','Når noe i kroppen er ødelagt, og du må bli frisk.']]},
 {k:'grorud-03',type:'video',id:'v1',src:'media/mendes-v1.mp4',tittel:'Film 1: Mannen som fulgte etter',stopp:{t:40.75,q:'Hvem tror du mannen er?',a:['En tyv','Naboen','En speider fra en fotballklubb']}},
 {k:'grorud-04',type:'mc',q:'Hvor vokste Nuno opp?',a:['Sintra','Paris','Madrid'],r:0,forkl:'Sintra ligger like ved Lisboa i Portugal.'},
 {k:'grorud-05',type:'mc',q:'Hvem var mannen som fulgte etter Nuno?',a:['En tyv','En speider fra Sporting','En lærer'],r:1,forkl:'En speider. Han hadde sett at Nuno hadde talent.'},
 {k:'grorud-06',type:'les',tittel:'Nesten sendt hjem',t:`Nuno begynner i Sporting. Alt er nytt. De andre guttene er flinke. Treningene er harde.
Etter bare noen måneder er Nuno nær ved å bli sendt hjem.`},
 {k:'grorud-07',type:'gjett',q:'Hva tror du Nuno gjør?',a:['Han gir opp','Han jobber enda hardere','Han bytter til en annen idrett']},
 {k:'grorud-08',type:'les',tittel:'Han ga ikke opp',t:`Nuno ga ikke opp.
En av trenerne hans har fortalt hvordan Nuno var. Han likte å lære. Han jobbet hardt. Og han var alltid høflig mot andre.
Nuno fikk bli i Sporting. Han ble bedre og bedre.`},
 {k:'grorud-09',type:'video',id:'v2',src:'media/mendes-v2.mp4',tittel:'Film 2: Fra angriper til back'},
 {k:'grorud-10',type:'mc',q:'Hvilken posisjon spilte Nuno da han var liten?',a:['Keeper','Midtbane','Spiss'],r:1,forkl:'Han spilte på midtbanen og likte å angripe.'},
 {k:'grorud-11',type:'mc',q:'Hva sa treneren Luis Enrique til Nuno?',a:['Du må skyte mer','Du må forsvare bedre','Du må løpe saktere'],r:1,forkl:'«Du må forsvare bedre. Da får du lov til å angripe.»'},
 {k:'grorud-12',type:'les',tag:'ET STILLE KAPITTEL',tittel:'Pappa ville vært stolt',t:`Dette kapittelet handler om familien til Nuno.
Pappaen til Nuno ble alvorlig syk. Han døde mens Nuno var tenåring.
Nuno savnet pappa. Han tenkte mye på ham.
Etter de første kampene på A-laget sa Nuno: «Pappa ville vært stolt av meg.»
Mamma var også viktig for Nuno. Hun var der da han skrev under en ny kontrakt. Hun gråt av glede.
Nuno spiller ikke bare for seg selv. Han spiller for familien sin.`},
 {k:'grorud-13',type:'skriv',id:'spillerfor',q:'Hvem spiller du for?',start:'Jeg spiller for ',chips:[],min:3,valgfri:true,hint:'Du kan skrive, eller du kan trykke «Hopp over». Det du skriver, er bare for deg og læreren din.'},
 {k:'grorud-14',type:'les',tittel:'To minutter før midnatt',t:`Nuno er 19 år. Store klubber vil ha ham.
Det er siste dag klubbene kan kjøpe spillere. Klokka går.
Nuno skriver under for PSG. Klokka er 23.58. Bare to minutter før det var for sent!
I Paris trener han med Messi, Neymar og Mbappé.`},
 {k:'grorud-15',type:'les',tittel:'Ti måneder borte',t:`I april 2023 skader Nuno seg bak på låret. Han må opereres.
Han er borte i ti måneder. Han trener for å bli frisk. Dag etter dag. Alene.
Det er lett å bli lei. Men Nuno gir ikke opp.
I februar 2024 er han tilbake på banen.`},
 {k:'grorud-16',type:'les',bilde:'stadion',tittel:'«Forsvar bedre»',t:`Treneren Luis Enrique sier til Nuno: «Du må forsvare bedre. Da skal du få frihet til å angripe.»
Nuno hører på treneren. Han øver på å forsvare.
I 2025 vinner PSG Champions League. Nuno er med.
Mange mener at Nuno er den beste venstrebacken i verden. Men Nuno liker ikke å si at han er best.`},
 {k:'grorud-17',type:'mc',q:'Hvor lenge var Nuno skadet?',a:['Ti dager','Ti måneder','Ti år'],r:1,forkl:'Ti måneder. Han trente seg tilbake.'},
 {k:'grorud-18',type:'skriv',id:'nuno',q:'Hva kan du lære av Nuno?',start:'Jeg kan lære at ',chips:['man ikke skal gi opp','man skal høre på treneren','man kan lære en ny posisjon'],min:5}
 ]},
/* ---------- 5 AMMERUD ---------- */
{id:'ammerud',navn:'Ammerud',tittel:'Tren som en proff',dag:'Onsdag',min:40,
 plan:['4 nye ord','Hva forskerne vet om trening','Lag din egen treningsuke','Svar på 3 spørsmål'],
 steg:[
 {k:'ammerud-01',type:'ord',ord:[['forsker','En som finner ut ting med tester og tall.'],['løkkefotball','Fotball for gøy med venner, uten trener.'],['svak fot','Foten du ikke skyter så godt med.'],['trenbar','At du hører på treneren og prøver det han sier.']]},
 {k:'ammerud-02',type:'les',tag:'FORSKNING',tittel:'Spill, spill, spill',t:`Forskere har spurt mange proffer: Hva gjorde dere da dere var barn?
De som ble proffer, spilte mye fotball for gøy. På løkka, i skolegården og i ballbingen. Uten trener.
Hvorfor hjelper det? Du må ta mange valg hele tiden. Hvor skal ballen? Hvem er fri? Slik lærer du å lese spillet.`},
 {k:'ammerud-03',type:'les',bilde:'stovner',tittel:'Din løkke',t:`På Stovner har du ballbinger mellom blokkene. Du har kunstgress bak senteret.
Det er din løkke.
Hver gang du spiller der med venner, trener du hodet og beina.`},
 {k:'ammerud-04',type:'gjett',q:'Hva tror du gjør deg til en bedre spiller?',a:['100 skudd med den gode foten','30 skudd med den svake foten','Å se 100 mål på YouTube']},
 {k:'ammerud-05',type:'les',tag:'FORSKNING',tittel:'Øv på det du ikke kan',t:`Mest sannsynlig de 30 skuddene med den svake foten.
Når du øver på det du ikke kan, lærer kroppen og hjernen noe nytt. Det føles tungt. Du bommer ofte. Men det er slik du blir bedre.
Willian og Nuno skyter begge med venstre. Treneren deres vil at alle skal øve med den svake foten også.`},
 {k:'ammerud-06',type:'les',tag:'FORSKNING',tittel:'Hvor mye trener de beste?',t:`Unge spillere i store klubber i Europa trener ofte rundt 10 timer i uka med trener.
Mer er ikke alltid bedre. Spillere som bare driver med én idrett fra de er små, blir oftere skadet.
Det beste er å trene med laget, spille for gøy og gjerne drive med en annen idrett også.`},
 {k:'ammerud-07',type:'les',tag:'FORSKNING',tittel:'Trenbar',t:`Forskere har sett på hodet til de beste. De har tre ting til felles.
De gjør jobben, også når den er kjedelig.
De hører på treneren og prøver det han sier.
Og de har tro på seg selv.`},
 {k:'ammerud-08',type:'gjett',q:'Treneren sier: «Du må bli bedre i duellene.» Hva gjør en proff?',a:['Blir sur','Sier at treneren tar feil','Spør hvordan og begynner å øve']},
 {k:'ammerud-09',type:'trening'},
 {k:'ammerud-10',type:'mc',q:'Hva gjorde proffene mye av da de var barn?',a:['Spilte fotball for gøy med venner','Så på TV','Løftet vekter'],r:0,forkl:'Løkkefotball lærer deg å lese spillet.'},
 {k:'ammerud-11',type:'mc',q:'Hvorfor skal du øve med den svake foten?',a:['Fordi det er lett','Fordi du blir bedre når du øver på det du ikke kan','Fordi treneren er slem'],r:1,forkl:'Det som er vanskelig, er det som gjør deg bedre.'},
 {k:'ammerud-12',type:'mc',q:'Hva betyr det å være trenbar?',a:['At du alltid vinner','At du hører på treneren og prøver det han sier','At du trener alene'],r:1,forkl:'Nuno hørte på Luis Enrique. Og ble bedre.'}
 ]},
/* ---------- 6 KALBAKKEN ---------- */
{id:'kalbakken',navn:'Kalbakken',tittel:'Søvn og mat',dag:'Onsdag',min:35,
 plan:['4 nye ord','Søvn er hemmelig trening','Mat er drivstoff','Regn ut leggetiden din','Svar på 3 spørsmål'],
 steg:[
 {k:'kalbakken-01',type:'ord',ord:[['energi','Krefter til å løpe og tenke.'],['protein','Byggesteiner til musklene. Finnes i kylling, fisk, egg og bønner.'],['karbohydrater','Drivstoff til kroppen. Finnes i ris, pasta, poteter og brød.'],['oppvarming','Øvelser før trening, så du ikke blir skadet.']]},
 {k:'kalbakken-02',type:'gjett',q:'Du trener hardt. Når blir musklene sterkere?',a:['Mens du trener','Mens du sover og hviler','Mens du spiser godteri']},
 {k:'kalbakken-03',type:'les',bilde:'natt',tag:'FORSKNING',tittel:'Søvn er hemmelig trening',t:`Musklene blir sterkere mens du sover. Da reparerer kroppen seg selv.
Leger sier at tenåringer trenger 8 til 10 timer søvn hver natt.
En studie spurte unge idrettsutøvere hvor mye de sov. De som sov mindre enn 8 timer, hadde nesten dobbelt så ofte vært skadet.`},
 {k:'kalbakken-04',type:'sovn'},
 {k:'kalbakken-05',type:'les',tag:'FORSKNING',tittel:'Mat er drivstoff',t:`Kroppen din er som en bil. Den trenger drivstoff.
Karbohydrater gir energi. Proteiner bygger musklene.
Frukt og grønnsaker holder deg frisk. Og drikk vann før, under og etter trening.
Ingen mat er forbudt. Men brus, chips og godteri gir ikke energi som varer.`},
 {k:'kalbakken-06',type:'valg',id:'mat',mini:true,bilde:'senter',tittel:'Etter trening',scene:`Trening er ferdig. Du er sulten. Du går innom Stovner senter.
Du har 50 kroner.`,
  a:[{t:'Brus og chips',e:0,fb:'Smaker godt. Men kroppen får lite av det den trenger etter trening. Greit av og til, ikke hver dag.'},
     {t:'En banan, en yoghurt og en flaske vann',e:2,fb:'Perfekt! Karbohydrater, protein og vann. Musklene får det de trenger.'},
     {t:'Ingenting. Jeg spiser middag senere.',e:1,fb:'Greit hvis middagen kommer snart. Kroppen henter seg raskest inn hvis du spiser litt etter trening.'}]},
 {k:'kalbakken-07',type:'les',tag:'FORSKNING',tittel:'Hold deg hel',t:`Skader er det verste for en fotballspiller.
Men mange skader kan unngås. FIFA har laget en oppvarming som heter 11+. Den tar omtrent 20 minutter.
Lag som brukte 11+, fikk omtrent 30 prosent færre skader. Det er nesten en tredjedel!`},
 {k:'kalbakken-08',type:'mc',q:'Hvor mange timer søvn trenger en tenåring?',a:['5 til 6 timer','8 til 10 timer','12 til 14 timer'],r:1,forkl:'8 til 10 timer hver natt.'},
 {k:'kalbakken-09',type:'mc',q:'Hva gir kroppen best energi før en kamp?',a:['Pasta med kylling','Chips og brus','Ingenting'],r:0,forkl:'Pasta gir karbohydrater. Kylling gir protein.'},
 {k:'kalbakken-10',type:'mc',q:'Hva er 11+?',a:['Et lag med 11 spillere','En oppvarming som gir færre skader','En ny fotballsko'],r:1,forkl:'11+ ga omtrent 30 prosent færre skader.'}
 ]},
/* ---------- 7 RØDTVET: GODE VALG ---------- */
{id:'rodtvet',navn:'Rødtvet',tittel:'Gode valg',dag:'Torsdag',min:60,stor:true,
 plan:['Et triks fra forskningen','6 tøffe valg på Stovner','Hva ville Willian gjort?','Lag dine egne hvis–så-planer'],
 steg:[
 {k:'rodtvet-01',type:'les',bilde:'stovner',tittel:'Valgene dine',t:`Hver dag tar du valg. Mange er små. Noen er store.
Små valg blir til vaner. Vaner blir til den du er.
Ingen kan ta valgene for deg. Ikke treneren. Ikke læreren. Bare du.
Nå skal du møte seks situasjoner på Stovner. Noen er tøffe.`},
 {k:'rodtvet-02',type:'les',tag:'FORSKNING',tittel:'Et triks: Hvis–så',t:`Forskere har funnet et triks som hjelper. Det heter en hvis–så-plan.
Du bestemmer på forhånd hva du skal gjøre:
«Hvis kompisene sier dropp trening, så sier jeg: Vi ses etterpå.»
Da trenger du ikke tenke når det skjer. Du bare gjør det.
Forskerne har testet dette på mange mennesker, også elever. De som lagde hvis–så-planer, klarte oftere å gjøre det de hadde bestemt seg for.`},
 {k:'rodtvet-03',type:'mc',q:'Hva er en hvis–så-plan?',a:['En plan du lager på forhånd: Hvis noe skjer, så gjør jeg dette','En plan for ferien','En plan treneren lager'],r:0,forkl:'Du bestemmer på forhånd. Da er det lettere når det skjer.'},
 {k:'rodtvet-04',type:'les',bilde:'linje',tittel:'Drømmemåleren',t:`Nå kommer seks valg.
Under hvert valg ser du toget ditt på linje 5.
Gode valg tar deg nærmere Paris. Dårlige valg tar deg tilbake mot Stovner.
Det finnes ikke alltid ett riktig svar. Tenk deg om.`},
 {k:'rodtvet-05',type:'valg',id:'d1',bilde:'tbane',tittel:'1. Linje 5 eller senteret?',
  scene:`Det er tirsdag. Du sitter på linje 5 på vei hjem fra skolen.
Treningen starter klokka 18.
Kompisene dine skal henge på Stovner senter.
«Bli med da! Dropp trening for én gang.»`,
  a:[{t:'Jeg blir med på senteret.',e:-1,fb:'Gøy der og da. Men treneren ser hvem som ikke kommer. Én gang blir fort to.'},
     {t:'Jeg går på trening og møter dem etterpå.',e:2,fb:'Sterkt. Du får både trening og venner. Det handler om rekkefølgen.'},
     {t:'Jeg spør om de vil bli med på trening.',e:2,fb:'Kult! Kanskje noen av dem begynner å spille. Gode venner gjør deg bedre.'}],
  twist:{scene:`Neste dag ler en av kompisene.
«Du blir aldri proff uansett. Hvorfor gidder du?»`,
   a:[{t:'Han har sikkert rett. Jeg slutter.',e:-2,fb:'Ikke la én setning stoppe deg. Ingen vet hvem som blir proff når de er 13. Men alle som ble proff, fortsatte å trene.'},
      {t:'Jeg ler med og går på trening likevel.',e:1,fb:'Smart. Du trenger ikke krangle. Du viser det med det du gjør.'},
      {t:'Jeg sier: «Kanskje ikke. Men jeg vil prøve.»',e:2,fb:'Modig og ærlig. Sånn svarer en kaptein.'}]},
  hvem:'Willian',ekte:{tag:'EKTE HISTORIE',t:`Læreren til Willian sier at andre gutter hadde mer talent. Men Willian hadde disiplin.
Han jobbet hardt, også når ingen så på. Han fortsatte, år etter år.`},
  plan:{hvis:'Hvis kompisene sier at jeg skal droppe trening,',sa:['sier jeg: «Vi ses etter trening.»','spør jeg om de vil bli med.']}},
 {k:'rodtvet-06',type:'valg',id:'d2',bilde:'natt',tittel:'2. Kvelden før kampen',
  scene:`Det er fredag kveld. I morgen klokka 10 har dere kamp.
Du ligger i senga med mobilen.
Gruppechatten er full av meldinger og videoer.
Klokka er 23.30.`,
  a:[{t:'Jeg ser videoer til klokka to.',e:-2,fb:'Da får du bare noen få timer søvn. Du blir trøtt og treg i kampen.'},
     {t:'Bare ti minutter til.',e:0,fb:'Ti minutter blir ofte en time. Bestem et klokkeslett, og hold det.'},
     {t:'Jeg sier god natt og legger mobilen langt unna senga.',e:2,fb:'Sterkt! Du er klar i morgen. Søvn er hemmelig trening.'}],
  twist:{scene:`Tenk deg at du sov for lite.
Treneren setter deg på benken.`,
   a:[{t:'Jeg er sur og sier at treneren er urettferdig.',e:-1,fb:'Treneren valgte de som var mest klare. Neste gang kan det være deg.'},
      {t:'Jeg heier på laget og er klar når jeg får sjansen.',e:2,fb:'Bra! Treneren ser holdningen din.'},
      {t:'Jeg spør treneren etterpå hva jeg må gjøre for å spille.',e:2,fb:'Proffens spørsmål. Da vet du hva du skal jobbe med.'}]},
  hvem:'en proff',ekte:{tag:'FORSKNING',t:`Leger sier at tenåringer trenger 8 til 10 timer søvn.
En studie fant at unge utøvere som sov mindre enn 8 timer, nesten dobbelt så ofte hadde vært skadet.`},
  plan:{hvis:'Hvis klokka er 22.30 og jeg fortsatt er på mobilen,',sa:['legger jeg den til lading utenfor rommet.','setter jeg den på flymodus.']}},
 {k:'rodtvet-07',type:'valg',id:'d3',bilde:'klasse',tittel:'3. Den vanskelige teksten',
  scene:`Det er norsk på skolen.
Læreren deler ut en tekst. Den er lang og vanskelig.
Noen på bakerste rad tuller.
«Bare gi opp. Det er kjedelig uansett.»`,
  a:[{t:'Jeg gir opp og tuller med dem.',e:-2,fb:'Da går timen bort. Og neste tekst blir like vanskelig.'},
     {t:'Jeg leser bare overskriften og later som.',e:-1,fb:'Da ser det ut som du jobber. Men hodet ditt trener ikke.'},
     {t:'Jeg leser så godt jeg kan og spør læreren om hjelp.',e:2,fb:'Det er akkurat det proffer gjør. De ber om hjelp når noe er vanskelig. Lesing er trening for hodet.'}],
  twist:{scene:`En uke senere får du tilbake en prøve.
Det gikk dårlig.`,
   a:[{t:'Jeg er dårlig på skolen. Jeg gir opp.',e:-2,fb:'Én prøve sier ikke hvem du er. Den sier hva du skal øve på.'},
      {t:'Jeg skylder på læreren.',e:-1,fb:'Det er lett. Men det gjør deg ikke bedre.'},
      {t:'Jeg spør læreren hva jeg skal øve på.',e:2,fb:'Sånn blir du bedre. Akkurat som på trening.'}]},
  hvem:'Willian',ekte:{tag:'EKTE HISTORIE',t:`Willian likte ikke å skrive. Han var ikke den flinkeste eleven.
Men skolen hjalp ham. Da han flyttet til klubben, sendte skolen papirene hans videre, så han kunne fortsette å lære.
Willian har sagt at han skylder skolen mye.`},
  plan:{hvis:'Hvis en tekst er vanskelig,',sa:['leser jeg én setning om gangen.','trykker jeg på «Les høyt».','spør jeg læreren om hjelp.']}},
 {k:'rodtvet-08',type:'valg',id:'d4',bilde:'bane',tittel:'4. Snus etter trening',
  scene:`Trening er ferdig.
En eldre gutt på laget tar fram en snusboks.
«Vil du ha? Alle gjør det. Du blir rolig av det.»`,
  a:[{t:'Jeg prøver én gang.',e:-2,fb:'Nikotin er svært avhengighetsskapende. Unge blir lettere avhengige enn voksne. Og det er 18 års aldersgrense.'},
     {t:'Nei takk.',e:2,fb:'Bra. Kort og greit. Du trenger ikke forklare deg.'},
     {t:'Nei. Jeg skal bli proff.',e:2,fb:'Sterkt! Du vet hva du vil.'}],
  twist:{scene:`Han gir seg ikke.
«Kom igjen. Ikke vær så pinlig.»`,
   a:[{t:'Jeg tar en for å slippe mas.',e:-2,fb:'Masing er et triks. Den som maser, vil at du skal gi etter. Du bestemmer over kroppen din.'},
      {t:'Jeg ler og bytter tema.',e:1,fb:'Det kan fungere. Du sier nei uten å lage drama.'},
      {t:'Jeg sier nei igjen og går bort til kompisene mine.',e:2,fb:'Riktig. Nei er et helt svar.'}]},
  hvem:'en proff',ekte:{tag:'FORSKNING',t:`Hjernen er ikke ferdig før du er rundt 25 år.
Nikotin kan skade de delene av hjernen som styrer oppmerksomhet, læring og selvkontroll.
Det er akkurat de delene en midtstopper trenger for å lese spillet.`},
  plan:{hvis:'Hvis noen tilbyr meg snus,',sa:['sier jeg: «Nei takk, jeg skal bli proff.»','sier jeg nei og går.']}},
 {k:'rodtvet-09',type:'valg',id:'d5',bilde:'tbane',tittel:'5. Lette penger',
  scene:`Det er kveld. Du venter på linje 5 på Stovner stasjon.
To eldre gutter kommer bort. De er hyggelige.
«Vil du tjene 500 kroner? Du må bare levere en pose til en kar. Ingen fare.»`,
  a:[{t:'Jeg tar jobben. Det er jo bare en pose.',e:-3,fb:'Dette er en felle. Kriminelle bruker ofte unge til sånne oppdrag. Etterpå er det vanskelig å komme seg ut. Du kan miste mye. Også fotballen.'},
     {t:'Jeg sier nei og går.',e:2,fb:'Riktig. Du trenger ikke forklare deg. Bare gå.'},
     {t:'Jeg sier nei, går, og forteller det til en voksen jeg stoler på.',e:3,fb:'Det beste valget. En voksen kan passe på deg hvis noen fortsetter å spørre.'}],
  twist:{scene:`Dagen etter står de der igjen.
«Hvorfor sa du nei? Er du feig? Alle andre gjør det.»`,
   a:[{t:'Jeg vil ikke virke feig. Jeg sier ja.',e:-3,fb:'Det er ikke feigt å si nei. Det er det tøffeste du kan gjøre.'},
      {t:'Jeg sier: «Jeg har trening,» og går.',e:2,fb:'Bra. Du trenger ingen lang forklaring.'},
      {t:'Jeg går rett til en voksen: læreren, treneren eller noen hjemme.',e:3,fb:'Smart og modig. Du skal ikke stå alene med dette.'}]},
  hvem:'Willian',ekte:{tag:'EKTE HISTORIE',t:`Der Willian vokste opp, var det mye fattigdom. I dag er byen hans rammet av kriminelle gjenger.
Læreren hans sier at Willian holdt seg unna trøbbel. Han var høflig og snill. Han brukte tiden på fotball.`},
  hjelp:true,
  plan:{hvis:'Hvis noen tilbyr meg lette penger,',sa:['sier jeg nei og går.','forteller jeg det til en voksen.']}},
 {k:'rodtvet-10',type:'valg',id:'d6',bilde:'benk',tittel:'6. Benken',
  scene:`Det er kamp på lørdag.
Treneren leser opp laget.
Navnet ditt blir ikke lest opp.
Du skal sitte på benken.`,
  a:[{t:'Jeg slutter på laget.',e:-3,fb:'Da er drømmen over. Alle proffer har sittet på benken.'},
     {t:'Jeg sitter sur og sier at treneren er dum.',e:-1,fb:'Treneren ser det. Og laget merker det.'},
     {t:'Jeg heier på laget og spør treneren etterpå hva jeg skal bli bedre på.',e:3,fb:'Proffens valg! Nå vet du hva du skal øve på.'}],
  twist:{scene:`Treneren svarer: «Du må bli bedre i duellene.»`,
   a:[{t:'Jeg gjør ingenting. Jeg er god nok.',e:-1,fb:'Da står du på samme sted neste lørdag.'},
      {t:'Jeg øver på dueller på hver trening.',e:2,fb:'Bra! Målrettet trening.'},
      {t:'Jeg ber en kompis øve dueller med meg i ballbingen.',e:2,fb:'Sterkt! Ekstra trening, og gøy med en venn.'}]},
  hvem:'Willian',ekte:{tag:'EKTE HISTORIE',t:`Willian fikk nei av Liga de Quito da han var 15 år.
Joshua King spilte bare to kamper for A-laget i Manchester United.
Nuno var nær ved å bli sendt hjem fra Sporting.
Alle tre fortsatte. Alle tre ble proffer.`},
  plan:{hvis:'Hvis jeg havner på benken,',sa:['heier jeg på laget og spør treneren hva jeg skal øve på.','trener jeg ekstra på det treneren sier.']}},
 {k:'rodtvet-11',type:'meter'},
 {k:'rodtvet-12',type:'planvalg'},
 {k:'rodtvet-13',type:'skriv',id:'vanskelig',q:'Hvilket valg er vanskeligst for deg på Stovner? Hvorfor?',start:'Det vanskeligste valget for meg er ',chips:['å gå på trening','å legge meg tidlig','å lese vanskelige tekster','å si nei'],min:6}
 ]},
/* ---------- 8 PARIS ---------- */
{id:'paris',navn:'Paris',tittel:'Endestasjon',dag:'Torsdag',min:45,slutt:true,
 plan:['Les hvordan Willian kom til toppen','Plan B','Lag planen din','Skriv under kontrakten','Avslutning med hymne'],
 steg:[
 {k:'paris-01',type:'ord',ord:[['Champions League','Turneringen for de beste klubbene i Europa.'],['Ballon d’Or','Prisen til verdens beste fotballspiller.'],['ydmyk','At du ikke skryter, selv om du er god.'],['kontrakt','En avtale du skriver under på.']]},
 {k:'paris-02',type:'les',tittel:'Ikke det største talentet',t:`Lærerne til Willian sier at han ikke var den med de flotteste triksene. Andre gutter var mer spektakulære.
Forskjellen var disiplin, en sterk kropp og stille innsats.
Talent er fint. Men det er innsatsen som tar deg langt.`},
 {k:'paris-03',type:'gjett',q:'Hvor gammel tror du Willian var da han spilte sin første kamp for A-laget?',a:['15 år','18 år','25 år']},
 {k:'paris-04',type:'les',tittel:'Den første kampen',t:`Han var 18 år. Det var i november 2019.
I 2021 vant laget hans ligaen i Ecuador for første gang i klubbens historie.`},
 {k:'paris-05',type:'les',tittel:'Til Europa',t:`Etter Ecuador flyttet Willian til Belgia. Den første sesongen skadet han skulderen.
Sesongen etter ble han seriemester og vant cupen.
Så spilte han i Tyskland. I 2024 kom han til PSG. Han var den første spilleren fra Ecuador i PSG.`},
 {k:'paris-06',type:'les',bilde:'paris',tittel:'På toppen',t:`Med PSG har Willian vunnet Champions League to ganger, i 2025 og 2026.
Kapteinen Marquinhos har sagt at Willian er den beste forsvareren i verden.
Willian ble også nominert til Ballon d’Or.
Og han har ikke glemt hjemstedet sitt. Han sender gaver og leker til barna i nabolaget der han vokste opp.`},
 {k:'paris-07',type:'les',tag:'FORSKNING',tittel:'Plan A og plan B',t:`Husk: Bare 4 av 100 talenter når helt til topps.
Derfor trenger alle en plan B. Skolen er plan B.
Men plan A trenger også skolen. En proff må lese kontrakter, lære nye språk og forstå taktikk.
Forskere i Sverige fant at de beste spillerne også var best på tester av hjernen: å konsentrere seg, huske og planlegge. Det trener du på skolen.`},
 {k:'paris-08',type:'mc',q:'Hvor mange ganger har Willian vunnet Champions League?',a:['Én gang','To ganger','Ti ganger'],r:1,forkl:'To ganger, i 2025 og 2026.'},
 {k:'paris-09',type:'mc',q:'Hva sa lærerne var forskjellen på Willian og de andre?',a:['Triksene','Disiplin og stille innsats','Flaks'],r:1,forkl:'Disiplin og stille innsats.'},
 {k:'paris-10',type:'skriv',id:'planb',q:'Hva er din plan B hvis du ikke blir proff?',start:'Min plan B er ',chips:['å bli trener','å jobbe med idrett','å bli frisør','å bli elektriker','vet ikke ennå'],min:4},
 {k:'paris-11',type:'skriv',id:'fag',q:'Hvilket skolefag vil du bli bedre i? Hva skal du gjøre?',start:'Jeg vil bli bedre i ',chips:['norsk','matte','engelsk','lesing'],min:6},
 {k:'paris-12',type:'minplan'},
 {k:'paris-13',type:'kontrakt'}
 ]}
];

const KILDER=[
 'Willian Pacho: Expreso.ec (læreren Tony Ramírez, oppvekst i El Blanquito), Extra.ec (skolen 3 de Julio, permisjonen), Primicias.ec, Teleamazonas, France 24 (Marquinhos), PSG-dokumentaren «Tras los pasos de Willian Pacho».',
 'Joshua King: Store norske leksikon, Wikipedia, Dagbladet (fotballskolen på Stovner 2021), FourFourTwo.',
 'Nuno Mendes: PSG, Sporting, A Bola, Record (kilder sjekket tidligere).',
 '4 av 100: Moran mfl. (2024), International Journal of Sports Science & Coaching. Pressemelding fra University of Essex.',
 'Løkkefotball: Ford mfl. (2009), Hornig mfl. (2016). Målrettet trening: Ward mfl. (2007). Trenbarhet og psykologi: MacNamara mfl. (2010).',
 'Søvn: Milewski mfl. (2014), J Pediatr Orthop. American Academy of Sleep Medicine (8–10 timer for 13–18 år).',
 '11+: Sadigursky mfl. (2017), BMC Sports Science, Medicine and Rehabilitation.',
 'Hjernen og fotball: Vestberg mfl. (2012), PLoS ONE.',
 'Hvis–så-planer: Gollwitzer & Sheeran (2006), Advances in Experimental Social Psychology. Duckworth mfl. (2011), Educational Psychology.',
 'Fremtids-jeget («Når jeg er 20 år»): Oyserman, Bybee & Terry (2006), Journal of Personality and Social Psychology.',
 'Snus og nikotin: ung.no (Helsedirektoratet), Helsenorge.',
 'Talentmiljø: Henriksen & Stambulova (2023).',
 'Stovner, linje 5 og Stovner senter: lokalhistoriewiki.no, Ruter, Oslo kommune.'
];
