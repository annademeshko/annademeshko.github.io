'use strict';
// A reading chapter. Each account keeps its own museum record or interview.
const pirotStories={
 "ru": {
  "name": "Ткачихи Пирота",
  "heading": "Кто ткал эти килимы?",
  "lead": "На килимах из Пирота иногда можно прочесть имя. Но даже если рядом стоит дата, ещё не ясно, кто сидел за станком.",
  "go": "К станку",
  "notes": "Прочитать истории ткачих",
  "entries": [
   [
    "Ромбы до самого края",
    "Вспомни килим с обложки. Вокруг красного поля идёт несколько полос мелкого орнамента. А теперь представь, что ромбы растут, один внутри другого, пока для каймы совсем не останется места.",
    "Так выглядит килим 1792 года из Пирота. В Этнографическом музее в Белграде его можно найти по номеру 18311.",
    "Этнографический музей, Белград"
   ],
   [
    "На память Данице",
    "18 мая 1886 года. Среди узоров на килиме можно прочесть дату и посвящение Данице. Подпись тоже выткана кириллицей. Всего две буквы, «Д» и «П».",
    "В музее выяснили, кому принадлежат инициалы. Даринка Петкович из Пирота подарила килим своей невестке Данице. Соткала ли она его сама или заказала у другой мастерицы? Этого мы до сих пор не знаем.",
    "Музей прикладного искусства, № 17338"
   ],
   [
    "Черепаха, стул и наследный принц",
    "Что у них общего? Так в Пироте называли узоры. На узком килиме с надписью «Пирот, 1941» они собраны вместе, как в альбоме. У каждого узора своё место в полосе или отдельном окошке.",
    "Среди них есть и «бомбы», по-сербски bombe. Спустя восемьдесят лет это же название встречается в описании килима, которому посвящена выставка.",
    "Музей прикладного искусства, № 11430",
    "Килим 2021 года"
   ],
   [
    "Станок в витрине",
    "В семье Ружицы Илич было пять сестёр. Младшие учились ткать у старших. Сама Ружица села за станок после четвёртого класса.",
    "В 1957 году Ружица с подругой три месяца ткала в Швейцарии. Станок стоял прямо в витрине музея или галереи. Ружица вспоминала, как прохожие останавливались, а потом заходили внутрь посмотреть поближе. Так было больше чем в двадцати городах.",
    "Ружица Илич в интервью AgroMedia"
   ],
   [
    "В соседней комнате",
    "В городской галерее Пирота старшеклассники придумывали собственные узоры для килимов. За стеной взрослые учились ткать. Среди них была Зорица Делчев.",
    "Её мать ткачеством кормила семью. Сама Зорица решила освоить ремесло уже взрослой, чтобы однажды тоже научить кого-нибудь ткать.",
    "Репортаж из Пирота, РТС"
   ],
   [
    "Чему учатся пять лет",
    "Чуть сильнее потянешь нить утка, и полотно начнёт сужаться. Ясмина Киров, воспитательница по образованию, вспоминала, как училась чувствовать это натяжение. За полгода она освоила азы. По её оценке, чтобы самостоятельно соткать сложный килим, нужно хотя бы пять лет практики.",
    "2 декабря 2026 года ЮНЕСКО включила знания и навыки ткачества пиротских килимов в Репрезентативный список нематериального культурного наследия человечества.",
    "Интервью с Ясминой Киров",
    "Решение ЮНЕСКО",
    "Минкульт Сербии"
   ]
  ]
 },
 "en": {
  "name": "Pirot’s weavers",
  "heading": "Who wove these kilims?",
  "lead": "Some Pirot kilims bear a name and a date. Even then, it can be hard to tell who sat at the loom.",
  "go": "Back to the loom",
  "notes": "Read the weavers’ stories",
  "entries": [
   [
    "Diamonds to the very edge",
    "Think of the kilim on the cover. Several bands of small motifs frame the red centre. Now imagine the diamonds growing, one inside another, until there’s no room left for a border.",
    "That’s how a weaver in Pirot filled a kilim in 1792. You can find it in the Ethnographic Museum in Belgrade under the number 18311.",
    "Ethnographic Museum, Belgrade"
   ],
   [
    "A keepsake for Danica",
    "18 May 1886. Among the patterns on a kilim, someone wove a date, a dedication to Danica and two initials, D. P., all in Cyrillic.",
    "The museum traced those initials to Darinka Petković of Pirot. She gave the kilim to her sister-in-law. Did Darinka weave it herself or ask another weaver to make it? We still don’t know.",
    "Museum of Applied Art, no. 17338"
   ],
   [
    "A turtle, a chair and a crown prince",
    "What do they have in common? In Pirot, all three are names for patterns. A narrow kilim marked “Pirot, 1941” gathers them together like a sampler. Each has a place in a band or a little square of its own.",
    "Among them are bombe, or bombs. Eighty years later, the same name turns up in the title of the kilim in this exhibition.",
    "Museum of Applied Art, no. 11430",
    "The 2021 kilim"
   ],
   [
    "A loom in the window",
    "Ružica Ilić was one of five sisters. The younger girls learned to weave from the older ones. Ružica took her place at the loom after fourth grade.",
    "In 1957, she and a friend spent three months weaving in the windows of museums and galleries across Switzerland. Ružica remembered passers-by stopping in the street, then coming inside for a closer look. They did this in more than twenty towns and cities.",
    "Ružica Ilić in conversation with AgroMedia"
   ],
   [
    "In the next room",
    "At the city gallery in Pirot, high school students were inventing patterns for kilims of their own. Next door, a group of adults were learning to weave. One of them was Zorica Delčev.",
    "Her mother had supported the family by weaving. Now, as an adult, Zorica wanted to learn so that one day she could teach someone else.",
    "RTS reports from Pirot"
   ],
   [
    "What takes five years to learn?",
    "Pull the weft a little too tight and the cloth begins to narrow. Jasmina Kirov, who trained as a preschool teacher, remembers learning to judge that tension. Six months taught her the basics. She reckons it takes at least five years of practice to weave a complex kilim on your own.",
    "On 2 December 2026, UNESCO inscribed the knowledge and skills of Pirot kilim weaving on the Representative List of the Intangible Cultural Heritage of Humanity.",
    "Interview with Jasmina Kirov",
    "UNESCO decision",
    "Serbian Ministry of Culture"
   ]
  ]
 },
 "sr": {
  "name": "Pirotske ćilimarke",
  "heading": "Ko je tkao ove ćilime?",
  "lead": "Na ponekom pirotskom ćilimu mogu se pročitati i ime i datum. Pa ipak, ni tada ne znamo uvek ko je sedeo za razbojem.",
  "go": "Nazad na razboj",
  "notes": "Pročitaj priče ćilimarki",
  "entries": [
   [
    "Rombovi sve do ivice",
    "Seti se ćilima sa naslovne strane. Oko crvenog polja niže se nekoliko traka sitnih šara. Sad zamisli kako rombovi rastu jedan u drugom, sve dok više ne ostane mesta za borduru.",
    "Tako izgleda jedan pirotski ćilim iz 1792. godine. U Etnografskom muzeju u Beogradu vodi se pod brojem 18311.",
    "Etnografski muzej u Beogradu"
   ],
   [
    "Snaji Danici za uspomenu",
    "18. maj 1886. Među šarama ćilima ćirilicom su utkani datum, posveta Danici i inicijali „Д. П.”.",
    "U muzeju su utvrdili čiji su inicijali. Darinka Petković iz Pirota poklonila je ćilim svojoj snaji. Da li ga je sama otkala ili je zamolila drugu ćilimarku da to učini? To još ne znamo.",
    "Muzej primenjene umetnosti, br. 17338"
   ],
   [
    "Kornjača, stolica i prestolonaslednik",
    "Šta im je zajedničko? Sve su to nazivi pirotskih šara. Na uskom ćilimu s natpisom „Pirot, 1941“ našle su se jedna uz drugu, kao u zbirci uzoraka. Svaka ima svoje mesto u traci ili u zasebnom polju.",
    "Među njima su i bombe. Osamdeset godina kasnije, ista reč se pojavljuje u nazivu ćilima kome je posvećena ova izložba.",
    "Muzej primenjene umetnosti, br. 11430",
    "Ćilim iz 2021. godine"
   ],
   [
    "Razboj u izlogu",
    "U porodici Ružice Ilić bilo je pet sestara. Mlađe su učile da tkaju od starijih. Ružica je sela za razboj posle četvrtog razreda osnovne škole.",
    "Godine 1957. Ružica i njena drugarica provele su tri meseca u Švajcarskoj tkajući u izlozima muzeja i galerija. Ružica se sećala kako su prolaznici zastajali na ulici, pa ulazili da izbliza vide šta njih dve rade. Tako je bilo u više od dvadeset gradova.",
    "Razgovor s Ružicom Ilić za AgroMedia"
   ],
   [
    "U susednoj prostoriji",
    "U gradskoj galeriji u Pirotu srednjoškolci su smišljali šare za svoje ćilime. U susednoj prostoriji odrasli su učili da tkaju. Među njima je bila i Zorica Delčev.",
    "Njena majka je tkanjem hranila porodicu. Zorica je tek u zrelim godinama poželela da nauči zanat kako bi jednog dana i sama mogla nekoga da nauči da tka.",
    "Reportaža RTS-a iz Pirota"
   ],
   [
    "Šta se uči pet godina?",
    "Čim se potka malo jače zategne, ćilim počinje da se sužava. Jasmina Kirov, po struci vaspitačica, seća se kako je učila da oseti koliko treba da povuče nit. Za šest meseci savladala je osnove. Po njenoj proceni, potrebno je bar pet godina rada da bi ćilimarka mogla sama da otka tako složen ćilim.",
    "Pirotsko ćilimarstvo, znanja i veštine tkanja, upisano je 2. decembra 2026. na Uneskovu Reprezentativnu listu nematerijalnog kulturnog nasleđa čovečanstva.",
    "Razgovor sa Jasminom Kirov",
    "Odluka Uneska",
    "Ministarstvo kulture Srbije"
   ]
  ]
 }
};
const pirotSources=[
 [
  "https://etnografskimuzej.rs/en/zbirka/textile-furnishings/"
 ],
 [
  "https://islamicart.museumwnf.org/database_item.php?id=object%3BDCA%3Bsb%3BMus31%3B10%3Ben"
 ],
 [
  "https://islamicart.museumwnf.org/database_item.php?id=object%3BDCA%3Bsb%3BMus31%3B5%3Ben",
  "https://kilim.rs/en/product/chests-ladys-heart-tables-and-bombs-2021/"
 ],
 [
  "https://www.agromedia.rs/Zivot-na-selu/obicaji/prica-najstarije-pirotske-cilimarke-pravi-pirotski-cilim-koristice-pokolenja/"
 ],
 [
  "https://www.rts.rs/vesti/srbija-danas/4932533/.html?print=true"
 ],
 [
  "https://cilim.rs/veste-ruke-za-unikatno-umetnicko-delo/",
  "https://ich.unesco.org/en/decisions/21.COM/7.B.23",
  "https://www.kultura.gov.rs/vest/sr/30799/pirotsko-cilimarstvo-na-uneskovoj-listi-nematerijalnog-kulturnog-nasledja-covecanstva.php"
 ]
];
function writeHistory(language){
 const data=pirotStories[language],years=[1792,1886,1941,1957,2022,2026];
 const host=document.getElementById('chronicle');
 if(host.dataset.language===language)return;
 host.dataset.language=language;
 const el=(name,label)=>{const a=document.createElement(name);a.textContent=label;return a};
 host.querySelector('h2').textContent=data.heading;
 host.querySelector('header p').textContent=data.lead;
 const band=host.querySelector('#stepBand');
 if(!band.childElementCount){
  // A stepped border drawn in units of four threads, not a photograph of any historical piece.
  let stitches='';
  for(let y=-17;y<=17;y++)for(let x=0;x<105;x++){
   const d=Math.floor((Math.abs(x%36-17)+1)/2)+Math.floor((Math.abs(y)+1)/2);
   if(d<2||d===3||d===4||d===7||d===8||d>=12&&d<=14||d===17)
    stitches+='M'+4*x+' '+4*(y+17)+'h4v4h-4z'
  }
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',stitches);path.setAttribute('stroke','none');path.setAttribute('fill','currentColor');band.append(path)
 }
 host.querySelector('#years').replaceChildren(...data.entries.map(([title,a,b,...sources],i)=>{
  const piece=document.createElement('article'),story=document.createElement('div'),refs=document.createElement('footer');
  const label=el('time',years[i]);label.dateTime=String(years[i]);
  story.append(el('h3',title),el('p',a),el('p',b));
  sources.forEach((source,j)=>{
   const link=el('a',source);link.href=pirotSources[i][j];link.target='_blank';link.rel='noopener noreferrer';
   const mark=el('span','↗');mark.setAttribute('aria-hidden','true');link.append(mark);refs.append(link)
  });
  story.append(refs);piece.append(label,story);return piece
 }));
 host.querySelector('#weaveAgain span').textContent=data.go;
 document.querySelector('#openHistory span').textContent=data.notes
}
