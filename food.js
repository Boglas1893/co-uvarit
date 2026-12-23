// Skupina, kód, název, jednotka, ikona, alergeny a další názvy.
export const groups=['Zelenina','Přílohy','Mléčné a vejce','Náhražky','Luštěniny','Ovoce','Spíž','Koření']
export const foods={}
export const basics=['salt','pepper','oil','water']
export function add(group,list){
 for(const line of list.trim().split('\n')){
  const [id,name,unit,icon,allergens='',aliases='']=line.trim().split('|')
  if(foods[id])throw Error(id)
  foods[id]={id,name,unit,icon,group,allergens:allergens?allergens.split(','):[],aliases}
 }
}
add(0,`
pot|Brambory|g|🥔
tom|Rajčata|g|🍅||rajče
on|Cibule|g|🧅
gar|Česnek|stroužky|🧄
car|Mrkev|g|🥕
pap|Paprika|g|🫑
zuc|Cuketa|g|🥒
bro|Brokolice|g|🥦
spin|Špenát|g|🥬
mush|Žampiony|g|🍄||houby`)
add(1,`
pasta|Těstoviny|g|🍝|lepek|špagety kolínka bezvaječné
rice|Rýže|g|🍚
bread|Chléb|g|🍞|lepek|chleba
flour|Hladká mouka|g|🌾|lepek|pšeničná`)
add(2,`
egg|Vejce|ks|🥚|vejce|vajíčka
milk|Mléko|ml|🥛|mléko
che|Tvrdý sýr|g|🧀|mléko|eidam gouda
but|Máslo|g|🧈|mléko`)
add(3,`
tofu|Tofu|g|◻️|sója
tem|Tempeh|g|🫘|sója
mince|Rostlinné mleté|g|🌱|sója,lepek|mleté maso
chick|Rostlinné „kuřecí“ kousky|g|🌱|sója,lepek
burger|Rostlinný burger|ks|🍔|sója,lepek|burgery
sausage|Rostlinné klobásy|g|🌭|sója,lepek|klobása
slice|Rostlinné plátky|g|🌱|sója,lepek
ham|Vegetariánská šunka|g|🌱|sója,lepek,vejce,mléko
sal|Vegetariánský salám|g|🌱|sója,lepek,vejce,mléko
sei|Seitan|g|🌱|lepek
soy|Sójové maso|g|🫘|sója|sójové kostky`)
add(4,`
len|Červená čočka|g|🫘
bean|Fazole z konzervy|g|🫘||fazole vařené
pea|Cizrna z konzervy|g|🫘||cizrna vařená`)
add(5,'apple|Jablka|g|🍎||jablko')
add(6,`
pass|Rajčatová passata|ml|🥫||pyré pasírovaná rajčata
sauce|Sójová omáčka|ml|🍶|sója,lepek`)
add(7,`
salt|Sůl|g|🧂
pepper|Pepř|špetky|🌶️
oil|Olej|ml|🫗
water|Voda|ml|💧
mar|Majoránka|lžičky|🌿
red|Sladká paprika|lžičky|🌶️||mletá paprika`)
add(0,`
cab|Bílé zelí|g|🥬
kraut|Kysané zelí|g|🥬
cuc|Okurka|g|🥒
corn|Kukuřice z konzervy|g|🌽
green|Mražený hrášek|g|🫛
caul|Květák|g|🥦
aub|Lilek|g|🍆
lett|Listový salát|g|🥬
beet|Vařená řepa|g|🫜
leek|Pórek|g|🥬
ging|Zázvor|g|🫚`)
add(1,`
wrap|Tortilly|ks|🫓|lepek|tortilla
bun|Housky|ks|🥯|lepek|houska bulky
cous|Kuskus|g|🌾|lepek
nood|Rýžové nudle|g|🍜
crumb|Strouhanka|g|🍞|lepek
oat|Ovesné vločky|g|🌾|lepek
gnoc|Bramborové noky|g|🥔|lepek|gnocchi bez vajec
buck|Pohanka|g|🌾
puff|Listové těsto s máslem|g|🥐|lepek,mléko`)
add(2,`
yog|Bílý jogurt|g|🥣|mléko
cream|Smetana|ml|🥛|mléko
curd|Tvaroh|g|🥣|mléko
moz|Mozzarella|g|🧀|mléko
feta|Balkánský sýr|g|🧀|mléko|feta`)
add(5,`
lem|Citron|ks|🍋||citrón
ban|Banán|ks|🍌
berry|Jahody|g|🍓`)
add(6,`
coco|Kokosové mléko|ml|🥥
nut|Vlašské ořechy|g|🌰|skořápkové plody
pb|Arašídové máslo|g|🥜|arašídy
tah|Tahini|g|🫙|sezam
must|Hořčice|g|🫙|hořčice
sugar|Cukr|g|🍬
vin|Ocet|ml|🍶
jam|Džem|g|🍓||marmeláda`)
add(7,`
curry|Kari koření|lžičky|🟡|hořčice
cum|Římský kmín|lžičky|🌿
km|Kmín|lžičky|🌿
bas|Bazalka|g|🌿
dill|Kopr|g|🌿
cin|Skořice|lžičky|🪵
oreg|Oregano|lžičky|🌿`)
add(0,`
cel|Celer bulvový|g|🥬|celer
pars|Kořen petržele|g|🥕
pick|Kyselé okurky|g|🥒|hořčice
pump|Dýně hokkaido|g|🎃
parsley|Petrželová nať|g|🌿`)
add(1,`
las|Lasagne bez vajec|g|🍝|lepek
coarse|Hrubá mouka|g|🌾|lepek
dum|Houskový knedlík|g|🥖|lepek,vejce,mléko`)
add(2,`
ric|Ricotta|g|🥣|mléko
sour|Zakysaná smetana|g|🥣|mléko`)
add(6,`
paste|Rajčatový protlak|g|🥫
cran|Brusinky zavařené|g|🫙
cas|Kešu|g|🥜|skořápkové plody
dried|Sušené hříbky|g|🍄
starch|Kukuřičný škrob|g|🌽`)
add(7,`
bay|Bobkový list|ks|🍃
allspice|Nové koření|kuličky|🟤
thy|Tymián|lžičky|🌿
nutmeg|Muškátový oříšek|špetky|🌰
chili|Chilli vločky|špetky|🌶️
sage|Šalvěj|lístky|🌿`)
add(5,'apr|Sušené meruňky|g|🍑|siřičitany')
add(0,'sweetpot|Batáty|g|🍠||sladké brambory batát')
add(1,`
bulgur|Bulgur|g|🌾|lepek
pita|Pita chléb|ks|🫓|lepek|pita placky`)
add(4,'brown|Hnědá čočka z konzervy|g|🫘||vařená čočka')
add(5,'lime|Limetka|ks|🍋||limeta')
add(6,'sesame|Sezamová semínka|g|🌾|sezam')
add(7,`
mint|Máta|g|🌿
chives|Pažitka|g|🌿||šnytlík`)
