export type MenuItem = { name: string; price: string };

export type MenuCategory = {
  name: string;
  vegetarian: boolean;
  items: MenuItem[];
};

const rawCategories = [
["Veg soups",1,"Tomato soup|99;Veg sweet corn soup|119;Vegetable soup|119;Paneer soup|159;Cream of veg soup|149;Mushroom soup|149;Mushroom sweet corn soup|149;Cream of mushroom soup|149;Cream of paneer soup|159;Lemon coriander soup|119;Veg manchow soup|129;Hot and sour soup|139"],
["Non-veg soups",0,"Lemon coriander chicken soup|169;Chicken hot and sour soup|169;Chicken manchow soup|169;Chicken sweet corn soup|169;Mutton nalli soup|199;Mutton hot and sour soup|199;Mutton sweet corn soup|199;Chicken clear soup|149"],
["Veg starters",1,"Crispy corn|189;Veg lollipop (6)|179;Veg cutlet|179;Veg manchurian|179;Gobi manchurian|189;Gobi 65|189;Gobi chilli|189;Gobi pakoda|189;Veg shangrila|189;Veg crispy|199;Paneer chilli|249;Paneer 65|249;Paneer manchurian|249;Paneer dragon|259;Paneer majestic|259;Paneer 555|259;Paneer crispy fingers|259;Mushroom chilli|269;Mushroom 65|239;Pepper mushroom|239;Mushroom manchurian|239;Baby corn|249;Masala papad|59;Roasted papad|49;Fry papad|59;Finger chips|179"],
["Veg tikka",1,"Paneer tikka|299;Malai paneer tikka|299;Hariyali paneer tikka|299;Achari paneer tikka|299"],
["Egg starters",0,"Egg 65|189;Egg chilli|189;Egg manchurian|189;Egg ginger|189;Egg pakoda|199;Egg 555|199"],
["Chicken starters",0,"Chilli pepper chicken|329;Lemon chicken|329;Chicken hongkong|329;Kaju chicken dry|329;Chicken popcorn|329;Garlic chicken|339;Chicken shangrila|339;Chicken keema balls (6)|339;Crispy chicken|339;Rayalaseema chicken dry|349;Chicken lollipop (6)|349;Chicken drumsticks (6)|349;Chicken wings chilli (8)|329;Chicken 65|339;Chicken basket|329;Chicken oil kabab|329;Chicken 555|339;Chicken majestic|339;Chilli chicken|339;Chicken dragon|339;Pepper chicken|339"],
["Mutton starters",0,"Mutton chilli manchurian|359;Mutton ghee roast|359;Mutton keema balls (6)|389;Miryala mutton fry boneless|449"],
["Fish and prawns",0,"Apollo fish|389;Fish fry|389;Fish fingers|389;Pepper fish|389;Loose prawns|389;Fish tikka|399;Achari fish tikka|399;Andhra fish tikka|399;Ajwain fish tikka|399"],
["Tandoor",0,"Malai chicken tikka|389;Tandoori chicken full|569;Tandoori chicken half|299;Tangdi kabab (2 pcs)|299;Arabian chicken leg half|299;Chicken tikka|369;Hariyali chicken|379;Chicken banjara kabab|349"],
["Non-veg curries",0,"Telangana chicken|319;Rayalaseema chicken|339;Butter chicken|339;Kadai chicken|339;Chicken do pyaza|339;Andhra chicken|339;Chicken afghani|349;Chicken mughlai|349;Methi chicken|349;Chicken kolhapuri|339;Chicken chatpata|339;Kaju chicken curry|359;Punjabi chicken curry|339;Murgh banjara|359;Chicken angara|359;Mutton masala|379;Mutton curry|379;Mutton rogan josh|399;Methi mutton|399;Kaju mutton|349;Prawns curry|369;Fish curry|349;Mutton hyderabadi|359;Mutton kolhapuri|389;Mutton keema curry|409"],
["Veg curries",1,"Dal fry|180;Dal tadka|180;Kadai veg|249;Mix veg curry|239;Veg kolhapuri|249;Veg chatpata|249;Methi chaman|249;Plain palak|199;Palak paneer|249;Kaju paneer curry|249;Kadai paneer|249;Kaju curry|249;Paneer butter masala|269;Mushroom masala|279;Mushroom butter|279;Baby corn masala|239;Paneer tikka masala|289;Kaju tomato curry|279;Tomato curry|219;Veg chana masala|199;Aloo gobi masala|239"],
["Biryani",0,"Chicken mughlai biryani|249 / 319;Chicken dum biryani|199 / 299;Chicken special biryani|249 / 329;Chicken fry biryani|239 / 359;Sangam special biryani|485;Egg biryani|189;Fish biryani|369;Prawns biryani|379;Chicken lollipop biryani|319;Mutton keema biryani|349;Mutton dum biryani|349;Mutton fry biryani|359;Nalli gosht biryani|419"],
["Family packs",0,"Chicken biryani|899;Mutton biryani|1019;Fish biryani|1089;Prawns biryani|1199;Sangam special biryani|1499"],
["Veg biryani",1,"Veg biryani|199;Veg pulao|219;Kaju pulao|289;Biryani rice|119;Mushroom biryani|249;Paneer biryani|249"],
["Rice",1,"Mix vegetable rice|259;Veg fried rice|189;Veg chilli garlic fried rice|199;Paneer fried rice|229;Mushroom fried rice|219;Kaju paneer fried rice|249;Kaju fried rice|239;Jeera rice|189;Ghee rice|189;Curd rice|139;Special curd rice|139"],
["Roti and naan",1,"Butter naan|49;Plain naan|45;Garlic naan|79;Butter roti|35;Tandoori roti|29;Lachha paratha|59;Plain paratha|49;Aloo paratha|69;Masala kulcha|79;Plain kulcha|49;Butter kulcha|59;Pudina paratha|55;Pulka|25"],
["Desserts and drinks",1,"Kaddu ki kheer|99;Gulab jamun (2 pcs)|99;Lassi|79;Butter milk|49;Fresh lime soda|69"]
] as const;

export const MENU_CATEGORIES: MenuCategory[] = rawCategories.map(
  ([name, vegetarian, encodedItems]) => ({
    name,
    vegetarian: Boolean(vegetarian),
    items: encodedItems.split(';').map((encodedItem) => {
      const [itemName = '', price = ''] = encodedItem.split('|');
      return { name: itemName, price };
    }),
  }),
);
