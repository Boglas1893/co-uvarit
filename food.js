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
