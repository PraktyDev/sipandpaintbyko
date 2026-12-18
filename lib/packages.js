// All prices, inclusions and WhatsApp number live here. Edit this file to change the packages.
const WA='https://wa.me/2348149772246?text=';
// Package data. Prices and inclusions as supplied by KO.
const W='1 bottle of water',AI='Art instructor and supplies included. Take your masterpiece home.';
const RM=['Varuna chef’s special rice with chicken','Varuna egg wrap','Creamy Alfredo pasta (chicken)','Chicken burger or beef burger','Caesar salad'];
const PM=['Smokey jollof rice with chicken or turkey','Stir-fried rice with chicken or turkey'];
const P=[
{c:'p1',n:'The Palette',t:'Restaurant Standard',p:'₦71,500',s:'Painting on canvas + main dish + side + drink',l:[['Main (pick one)',RM],['Side (pick one)',['Oven-grilled potatoes','French fries','Plantain','Sweet potato wedges']],['Drink','Fresh juice, cocktail or mocktail from the restaurant menu']]},
{c:'p2',n:'The Atelier',t:'Restaurant Premium',p:'₦78,750',s:'Painting on canvas + appetiser + main dish + drink',l:[['Starter (pick one)',['Glazed BBQ wings','Thalia spice calamari','Chicken wings','Chicken spring rolls']],['Main (pick one)',RM],['Drink','Cocktail, mocktail or fresh juice from the restaurant menu']]},
{c:'p3',n:'The Easel',t:'Poolside Standard',p:'₦51,000',s:'Painting on canvas + main dish + juice or soda',l:[['Main (pick one)',[...PM,'Creamy Alfredo pasta with chicken','Burger (chicken or beef)','Chicken and chips']],['Drink','Orange or pineapple juice pack']]},
{c:'p4',n:'The Canvas',t:'Poolside Premium',p:'₦75,000',s:'Painting on canvas + appetiser + main dish + drink',l:[['Appetiser (pick one)',['Chicken spring rolls','Chicken wings','Peppered beef']],['Main (pick one)',[...PM,'Asun rice with goat meat','Creamy Alfredo pasta with chicken','Burger (chicken or beef)','Chicken and chips','Spaghetti bolognese']],['Drink','Cocktail or mocktail from the poolside menu']]},
// Easy Pour: KO did not say "tax inclusive", so it only says per person. [confirm with KO]
{c:'p5',n:'The Easy Pour',t:'Poolside Experience Only',p:'₦35,500',u:'per person',own:1,l:['Guided painting session','Choice of one cocktail, mocktail or milkshake','One bottle of water','Canvas and all necessary painting materials']}];
// Brown Label packages. "per person" assumed. [confirm with KO]
const B=[{c:'p1',n:'The Classic Canvas',t:'Sip & Paint at Brown Label',p:'₦26,000',u:'per person, tax inclusive',own:1,l:['Guided Sip & Paint experience','Choice of mocktail or smoothie','A bottle of water',AI]},
{c:'p3',n:'The Signature Canvas',t:'Sip & Paint at Brown Label',p:'₦30,000',u:'per person, tax inclusive',own:1,l:['Guided Sip & Paint experience','Choice of cocktail or milkshake','1 bottle of water',AI]}];
// Eko Spin packages (Ikate Elegushi, Lagos).
const E=[
{c:'p1',n:'Brew & Brush',t:'Hot Drink & Pastry',p:'₦28,500',u:'per person',own:1,l:['Guided painting session','Canvas and all painting materials',['One hot drink','Latte, Cappuccino, Caramel Cappuccino, Café Macchiato, Chai Latte or Hot Chocolate'],['One pastry','Choc Chip or Banana Muffin'],'One bottle of water']},
{c:'p3',n:'Iced Palette',t:'Cold Drink & Cookie',p:'₦32,500',u:'per person',own:1,l:['Guided painting session','Canvas and all painting materials',['One cold drink','Iced Latte, Iced Caramel Cappuccino, Iced Spanish Latte, Iced Matcha Latte, Iced Tea or an Acai Lemonade'],['One cookie','Choc Chip or White Choc'],'One bottle of water']},
{c:'p5',n:'Paint & Plate',t:'Main Dish & Drink',p:'₦44,000',u:'per person',own:1,l:['Guided painting session','Canvas and all painting materials',['One main','Club Sandwich, Beef Burger, Pasta Al Pomodoro, Chicken Alfredo or Stir Fry Pasta'],['One drink','any hot or iced coffee, iced matcha latte, tea or lemonade (excluding White Choc Matcha)'],'One bottle of water']}
];

export { WA, W, AI, P as varunaPackages, B as brownLabelPackages, E as ekoSpinPackages };
