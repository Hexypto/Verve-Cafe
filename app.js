/**
 * Verve Cafe - Premium Website Interaction & Cart Management (Multi-Page Aware)
 */

// --- Menu Database ---
const MENU_DATA = [
  // --- Burgers ---
  {
    id: "burg-crispy-potato",
    name: "Crispy Potato Burger",
    category: "Burgers",
    price: 99,
    veg: true,
    desc: "A golden crispy potato patty seasoned with local Indian spices, layered with fresh lettuce, tomatoes, and our signature herb mayo.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "burg-paneer",
    name: "Paneer Burger",
    category: "Burgers",
    price: 129,
    veg: true,
    desc: "Thick slice of premium grilled cottage cheese paneer, marinated in spices, topped with creamy tandoori spread and fresh onions.",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "burg-crispy-chicken",
    name: "Crispy Chicken Burger",
    category: "Burgers",
    price: 149,
    veg: false,
    desc: "Juicy batter-fried chicken breast fillet, served with crunchy lettuce, sliced pickles, and a premium smoky garlic sauce.",
    image: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=500&auto=format&fit=crop&q=80"
  },

  // --- Sandwiches ---
  {
    id: "sand-veg",
    name: "Veg Sandwich",
    category: "Sandwiches",
    price: 139,
    veg: true,
    desc: "Fresh garden vegetables including cucumber, tomato, capsicum, and cheddar cheese, layered in grilled buttered sourdough toast.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "sand-paneer-tikka",
    name: "Paneer Tikka Sandwich",
    category: "Sandwiches",
    price: 159,
    veg: true,
    desc: "Rich cubes of clay-oven tandoori paneer tikka, tossed with bell peppers and spiced mint chutney in a perfectly grilled sandwich.",
    image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "sand-grilled-chicken",
    name: "Grilled Chicken Sandwich",
    category: "Sandwiches",
    price: 179,
    veg: false,
    desc: "Slices of tender herb-grilled chicken breast, melted mozzarella cheese, and sun-dried tomatoes between golden grilled bread.",
    image: "https://images.unsplash.com/photo-1567234669013-216f4943f778?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "sand-chicken-tikka",
    name: "Chicken Tikka Sandwich",
    category: "Sandwiches",
    price: 189,
    veg: false,
    desc: "Succulent shredded chicken tikka tossed with onions, capsicum, and premium spicy tandoori mayonnaise, grilled to crispy perfection.",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=500&auto=format&fit=crop&q=80"
  },

  // --- Momos ---
  {
    id: "momo-veg-orig",
    name: "Veg Original Momos",
    category: "Momos",
    price: 129,
    veg: true,
    desc: "Authentic steamed dumplings stuffed with finely minced garden vegetables, ginger, and garlic. Served with spicy tomato-chilli chutney.",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "momo-veg-fried",
    name: "Veg Fried Momos",
    category: "Momos",
    price: 139,
    veg: true,
    desc: "Crispy, deep-fried vegetable momos golden on the outside, soft and savory on the inside. Accompanied by spicy Schezwan sauce.",
    image: "https://images.unsplash.com/photo-1625220194771-7ebedd0b70b9?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "momo-paneer-orig",
    name: "Paneer Original Momos",
    category: "Momos",
    price: 139,
    veg: true,
    desc: "Steamed Himalayan style dumplings loaded with premium grated cottage cheese paneer, coriander, and mild herbs.",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "momo-paneer-fried",
    name: "Paneer Fried Momos",
    category: "Momos",
    price: 149,
    veg: true,
    desc: "Deep-fried golden paneer momos offering a wonderful crunch and a rich, creamy spiced cheese filling.",
    image: "https://images.unsplash.com/photo-1625220194771-7ebedd0b70b9?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "momo-chicken-orig",
    name: "Chicken Original Momos",
    category: "Momos",
    price: 149,
    veg: false,
    desc: "Delicate steamed dumplings stuffed with juicy, spiced minced chicken and scallions. Served with our signature fiery red chilli dip.",
    image: "https://images.unsplash.com/photo-1625220194771-7ebedd0b70b9?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "momo-chicken-fried",
    name: "Chicken Fried Momos",
    category: "Momos",
    price: 159,
    veg: false,
    desc: "Tender chicken dumplings deep-fried to a rich gold. Extremely crispy, savory, and paired beautifully with mayonnaise and red dip.",
    image: "https://images.unsplash.com/photo-1625220194771-7ebedd0b70b9?w=500&auto=format&fit=crop&q=80"
  },

  // --- Wraps ---
  {
    id: "wrap-veg",
    name: "Veg Wrap",
    category: "Wraps",
    price: 119,
    veg: true,
    desc: "Warm tortilla stuffed with crispy potato wedges, shredded lettuce, cucumber, tomatoes, and sweet onion sauce.",
    image: "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "wrap-paneer",
    name: "Paneer Wrap",
    category: "Wraps",
    price: 149,
    veg: true,
    desc: "Grilled paneer cubes, capsicum, caramelized onion, rolled inside a soft flatbread with creamy mint Mayo spread.",
    image: "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "wrap-chicken",
    name: "Chicken Wrap",
    category: "Wraps",
    price: 179,
    veg: false,
    desc: "Succulent strips of grilled chicken breast, tossed with bell peppers and premium cheese dressing rolled in a fresh wrap.",
    image: "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "wrap-chicken-seekh",
    name: "Chicken Seekh Wrap",
    category: "Wraps",
    price: 199,
    veg: false,
    desc: "Skewered chicken seekh kebab chunks, pickled onions, and a splash of lemon mint dressing inside a hot toasted wrap.",
    image: "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?w=500&auto=format&fit=crop&q=80"
  },

  // --- Veg Pizzas ---
  {
    id: "pizza-corn-cheese",
    name: "Corn & Cheese Pizza",
    category: "Veg Pizzas",
    price: { "7\"": 120, "10\"": 239 },
    veg: true,
    desc: "Golden American sweet corn kernels loaded onto a rich bed of mozzarella cheese and classic tomato pizza sauce.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "pizza-verve-choice",
    name: "Verve Choice Pizza",
    category: "Veg Pizzas",
    price: { "7\"": 179, "10\"": 359 },
    veg: true,
    desc: "Our signature vegetarian pizza loaded with fresh button mushrooms, onions, crisp capsicums, and juicy red tomatoes.",
    image: "https://images.unsplash.com/photo-1571066811602-71683a3f680d?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "pizza-tandoori-paneer",
    name: "Tandoori Paneer Pizza",
    category: "Veg Pizzas",
    price: { "7\"": 199, "10\"": 389 },
    veg: true,
    desc: "A fiery fusion pizza topped with tandoori-marinated paneer chunks, crisp capsicum, onions, and spicy tomato sauce.",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "pizza-double-cheese-marg",
    name: "Double Cheese Margherita Pizza",
    category: "Veg Pizzas",
    price: { "7\"": 189, "10\"": 359 },
    veg: true,
    desc: "Simple elegance. Extra layers of 100% mozzarella cheese over our signature house-cooked herb tomato sauce.",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500&auto=format&fit=crop&q=80"
  },

  // --- Non-Veg Pizzas ---
  {
    id: "pizza-chicken-lovers",
    name: "Chicken Lovers Pizza",
    category: "Non-Veg Pizzas",
    price: { "7\"": 159, "10\"": 329 },
    veg: false,
    desc: "A meat-lovers delight featuring juicy grilled chicken kebab chunks, caramelized onions, and melting mozzarella cheese.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "pizza-spicy-chicken",
    name: "Spicy Chicken Pizza",
    category: "Non-Veg Pizzas",
    price: { "7\"": 219, "10\"": 469 },
    veg: false,
    desc: "Fiery red sauce base topped with seasoned grilled chicken chunks, sliced capsicums, red hot paprika, and heavy cheese.",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=80"
  },

  // --- Pasta ---
  {
    id: "pasta-veg-red",
    name: "Veg Red Sauce Pasta",
    category: "Pasta",
    price: 179,
    veg: true,
    desc: "Penne pasta cooked in our house-special tangy Italian tomato pomodoro sauce, tossed with olives, broccoli, and peppers.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "pasta-veg-white",
    name: "Veg White Sauce Pasta",
    category: "Pasta",
    price: 179,
    veg: true,
    desc: "Decadent penne pasta tossed in a rich, buttery, and creamy parmesan cheese sauce with sauteed mushrooms and bell peppers.",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "pasta-veg-mix",
    name: "Veg Mix Sauce Pasta",
    category: "Pasta",
    price: 189,
    veg: true,
    desc: "The best of both worlds. Penne in a luscious cream-and-tomato pink sauce, garnished with fresh herbs and cheese.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "pasta-chicken-red",
    name: "Red Sauce Chicken Pasta",
    category: "Pasta",
    price: 199,
    veg: false,
    desc: "Tender cubes of grilled chicken breast and penne pasta, tossed in a spiced tangy red tomato sauce with melted mozzarella.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "pasta-chicken-white",
    name: "White Sauce Chicken Pasta",
    category: "Pasta",
    price: 209,
    veg: false,
    desc: "Silky penne pasta and seasoned chicken slices bathed in our rich garlic-infused white cheese cream sauce.",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "pasta-chicken-mix",
    name: "Mixed Sauce Chicken Pasta",
    category: "Pasta",
    price: 219,
    veg: false,
    desc: "Creamy pink hybrid sauce tossed with shredded chicken breast, penne, Italian herbs, and topped with shredded parmesan.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&auto=format&fit=crop&q=80"
  },

  // --- Desserts ---
  {
    id: "dess-truffle-pastry",
    name: "Truffle Chocolate Pastry",
    category: "Desserts",
    price: 149,
    veg: true,
    desc: "A rich, moist multi-layered chocolate sponge pastry filled and frosted with premium dark chocolate ganache glaze.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "dess-walnut-brownie",
    name: "Walnut Brownie",
    category: "Desserts",
    price: 159,
    veg: true,
    desc: "Fudgy, dense chocolate brownie baked with fresh walnuts, featuring a cracked top and a chewy chocolate center.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "dess-hot-chocolate",
    name: "Hot Chocolate",
    category: "Desserts",
    price: 169,
    veg: true,
    desc: "Velvety Belgian chocolate melted with fresh milk and heavy cream, served hot with a light dusting of cocoa powder.",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "dess-wicket-brownie",
    name: "Wicket Brownie",
    category: "Desserts",
    price: 189,
    veg: true,
    desc: "An over-the-top specialty brownie loaded with extra chocolate chips, warm chocolate fudge drizzle, and nuts.",
    image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500&auto=format&fit=crop&q=80"
  },

  // --- Hot Coffee ---
  {
    id: "coffee-espresso",
    name: "Espresso",
    category: "Hot Coffee",
    price: 79,
    veg: true,
    desc: "A bold, intense shot of pure 100% Arabica espresso with a thick golden-brown crema.",
    image: "https://images.unsplash.com/photo-1510707577719-ee7c14d5163a?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "coffee-americano",
    name: "Americano",
    category: "Hot Coffee",
    price: 139,
    veg: true,
    desc: "A classic hot coffee made by diluting a rich espresso shot with hot water, preserving the bold aroma.",
    image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "coffee-cappuccino",
    name: "Cappuccino",
    category: "Hot Coffee",
    price: 149,
    veg: true,
    desc: "Perfect balance of rich espresso, steamed milk, and a thick, cloud-like layer of frothed milk on top.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "coffee-latte",
    name: "Latte",
    category: "Hot Coffee",
    price: 169,
    veg: true,
    desc: "A velvety smooth hot coffee combining a shot of espresso with steam-stretched silky milk and thin foam.",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "coffee-mocha",
    name: "Mocha",
    category: "Hot Coffee",
    price: 169,
    veg: true,
    desc: "Indulgent mocha combining our bold espresso with dark chocolate sauce, steamed milk, and cocoa dusting.",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=500&auto=format&fit=crop&q=80"
  },

  // --- Cold Coffee ---
  {
    id: "cold-iced-latte",
    name: "Iced Latte",
    category: "Cold Coffee",
    price: 129,
    veg: true,
    desc: "Espresso shot poured over chilled milk and ice cubes for a smooth, refreshing caffeine kick.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "cold-classic",
    name: "Classic Cold Coffee",
    category: "Cold Coffee",
    price: 139,
    veg: true,
    desc: "Our crowd-favorite rich and creamy cold coffee blended with vanilla ice cream, milk, and ice.",
    image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "cold-iced-americano",
    name: "Iced Americano",
    category: "Cold Coffee",
    price: 139,
    veg: true,
    desc: "Chilled espresso shot diluted with ice-cold water and served over ice cubes. Light and crisp.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "cold-mocha",
    name: "Mocha Cold Coffee",
    category: "Cold Coffee",
    price: 159,
    veg: true,
    desc: "Creamy cold coffee blended with deep Belgian chocolate sauce, milk, ice, and whipped topping.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80"
  },

  // --- Milkshakes ---
  {
    id: "shake-vanilla",
    name: "Vanilla Milkshake",
    category: "Milkshakes",
    price: 149,
    veg: true,
    desc: "Creamy milkshake blended with premium Madagascar vanilla beans, whole milk, and soft-serve ice cream.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "shake-strawberry",
    name: "Strawberry Milkshake",
    category: "Milkshakes",
    price: 149,
    veg: true,
    desc: "Thick and luscious shake made with real sweet strawberries, cold milk, and rich vanilla scoop.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "shake-butterscotch",
    name: "Butterscotch Milkshake",
    category: "Milkshakes",
    price: 149,
    veg: true,
    desc: "A sweet caramelized butterscotch crunch shake, topped with caramel drizzle and whipped cream.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "shake-chocolate",
    name: "Chocolate Milkshake",
    category: "Milkshakes",
    price: 159,
    veg: true,
    desc: "Rich, dense chocolate shake loaded with fudge syrup, blended into a decadent sweet dessert treat.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "shake-oreo",
    name: "Oreo Milkshake",
    category: "Milkshakes",
    price: 169,
    veg: true,
    desc: "Bestselling thick shake blended with crunchy Oreo cookies, sweet milk, and topped with cookie crumbs.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "shake-kitkat",
    name: "KitKat Milkshake",
    category: "Milkshakes",
    price: 189,
    veg: true,
    desc: "Crispy wafer crunch. Creamy milkshake blended with actual KitKat bars, cocoa, and heavy cream.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80"
  },

  // --- Special Combos ---
  {
    id: "combo-pizza-coke-fries",
    name: "Pizza + Coke + Fries",
    category: "Special Combos",
    price: 149,
    veg: true,
    desc: "A perfect mini combo: 1x Small Veg Pizza, 1x Chilled Coke, and 1x crispy Salted French Fries.",
    image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "combo-pizza-burger-coke",
    name: "Pizza + Burger + Coke",
    category: "Special Combos",
    price: 250,
    veg: true,
    desc: "Perfect party platter: 1x Small Paneer Pizza, 1x Veg Burger, and 1x cold Coke.",
    image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "combo-chk-pizza-nuggets",
    name: "Chicken Pizza + Nuggets + Coke",
    category: "Special Combos",
    price: 299,
    veg: false,
    desc: "Non-veg treat: 1x Small Chicken Lover Pizza, 1x crispy Chicken Nuggets, and 1x chilled Coke.",
    image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=500&auto=format&fit=crop&q=80"
  },
  {
    id: "combo-chk-pizza-burger",
    name: "Chicken Pizza + Chicken Burger + Coke",
    category: "Special Combos",
    price: 328,
    veg: false,
    desc: "The ultimate non-veg feast: 1x Small Spicy Chicken Pizza, 1x Crispy Chicken Burger, and 1x Coke.",
    image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=500&auto=format&fit=crop&q=80"
  }
];

// --- App State ---
let cart = JSON.parse(localStorage.getItem('verve_cart')) || [];
let selectedCategory = 'all';
let searchKeyword = '';
let isVegOnly = false;
let isNonVegOnly = false;
let activeOrderType = 'delivery'; // delivery, takeaway, dinein
let activeReviewSlide = 0;

// --- DOM Elements ---
const header = document.getElementById('header');
const navMenu = document.getElementById('nav-menu');
const hamburger = document.getElementById('hamburger');
const menuGrid = document.getElementById('menu-grid');
const menuEmpty = document.getElementById('menu-empty');
const menuSearch = document.getElementById('menu-search');
const filterTabs = document.getElementById('filter-tabs');
const vegSwitch = document.getElementById('veg-switch');
const nonvegSwitch = document.getElementById('nonveg-switch');

const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartFooter = document.getElementById('cart-footer');
const cartTotalPrice = document.getElementById('cart-total-price');

const custNameInput = document.getElementById('cust-name');
const custPhoneInput = document.getElementById('cust-phone');
const custLocationInput = document.getElementById('cust-location');

// --- Theme Toggle Logic ---
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
} else {
  document.documentElement.setAttribute('data-theme', 'light');
}

function updateThemeIcons(isDark) {
  const moonIcons = document.querySelectorAll('.theme-icon-moon');
  const sunIcons = document.querySelectorAll('.theme-icon-sun');
  
  if (isDark) {
    moonIcons.forEach(icon => icon.style.display = 'none');
    sunIcons.forEach(icon => icon.style.display = 'inline-block');
  } else {
    moonIcons.forEach(icon => icon.style.display = 'inline-block');
    sunIcons.forEach(icon => icon.style.display = 'none');
  }
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  updateThemeIcons(currentTheme === 'dark');

  // Bind click listener to theme toggle buttons
  document.querySelectorAll('#theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const newTheme = isDark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcons(!isDark);
    });
  });

  // Check URL parameters for page-to-page deep links
  const urlParams = new URLSearchParams(window.location.search);
  const catParam = urlParams.get('category');
  const itemParam = urlParams.get('item');
  
  if (catParam) {
    selectedCategory = catParam;
    // Set active class on filter tab element
    if (filterTabs) {
      document.querySelectorAll('.filter-tab').forEach(t => {
        t.classList.remove('active');
        if (t.dataset.category === catParam) {
          t.classList.add('active');
        }
      });
    }
  }

  // Render menu if we are on the menu page
  if (menuGrid) {
    renderMenu();
    
    // Scroll and flash target item if requested in parameters
    if (itemParam) {
      setTimeout(() => {
        const element = document.getElementById(`menu-card-${itemParam}`);
        if (element) {
          element.classList.add('highlight-flash');
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => element.classList.remove('highlight-flash'), 2000);
        }
      }, 500);
    }
  }

  // Render bestsellers if on Home page
  renderBestsellers();
  
  updateCartUI();
  setupEventListeners();
  startAutoReviews();
});

// --- Scroll & Navigation Effects ---
window.addEventListener('scroll', () => {
  // If we are on menu page, header is forced scrolled at all times
  if (document.body.classList.contains('menu-page')) {
    header.classList.add('scrolled');
  } else {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  
  // Highlight active section links (Home page only)
  if (!document.body.classList.contains('menu-page')) {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSec = 'home';
    sections.forEach(sec => {
      if (sec.id) {
        const secTop = sec.offsetTop - 120;
        if (window.scrollY >= secTop) {
          currentSec = sec.id;
        }
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `index.html#${currentSec}` || href === `#${currentSec}`) {
        link.classList.add('active');
      }
    });
  }
});

// Setup Events
function setupEventListeners() {
  // Mobile Hamburger Toggle
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  // Close Mobile Menu on Click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (hamburger) hamburger.classList.remove('active');
      if (navMenu) navMenu.classList.remove('active');
    });
  });

  // Search input change (Menu page only)
  if (menuSearch) {
    menuSearch.addEventListener('input', (e) => {
      searchKeyword = e.target.value.toLowerCase().trim();
      renderMenu();
    });
  }

  // Category filter tabs click (Menu page only)
  if (filterTabs) {
    filterTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.filter-tab');
      if (!tab) return;
      
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      selectedCategory = tab.dataset.category;
      renderMenu();
    });
  }

  // Veg/Non-veg switches (Menu page only)
  if (vegSwitch) {
    vegSwitch.addEventListener('change', (e) => {
      isVegOnly = e.target.checked;
      if (isVegOnly) {
        nonvegSwitch.checked = false;
        isNonVegOnly = false;
      }
      renderMenu();
    });
  }

  if (nonvegSwitch) {
    nonvegSwitch.addEventListener('change', (e) => {
      isNonVegOnly = e.target.checked;
      if (isNonVegOnly) {
        vegSwitch.checked = false;
        isVegOnly = false;
      }
      renderMenu();
    });
  }

  // Toggle cart drawer clicking header cart button
  const toggleBtn = document.getElementById('cart-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleCart);
  }
}

// --- Render Popular Bestsellers ---
function renderBestsellers() {
  const bestsellersGrid = document.getElementById('bestsellers-grid');
  if (!bestsellersGrid) return;
  
  // Pick specific bestsellers
  const bestsellersIds = ['pizza-double-cheese-marg', 'dess-walnut-brownie', 'coffee-latte', 'cold-classic'];
  const popularItems = MENU_DATA.filter(item => bestsellersIds.includes(item.id));
  
  bestsellersGrid.innerHTML = popularItems.map(item => {
    const basePrice = typeof item.price === 'object' ? item.price['7"'] : item.price;
    const isPizza = typeof item.price === 'object';
    
    return `
      <div class="popular-card">
        <div class="popular-img-container">
          <img src="${item.image}" alt="${item.name}" class="popular-img">
          <span class="popular-tag">BESTSELLER</span>
        </div>
        <div class="popular-details">
          <div class="popular-header">
            <h3 class="popular-title">${item.name}</h3>
            <span class="popular-price">₹${basePrice}${isPizza ? '*' : ''}</span>
          </div>
          <p class="popular-desc">${item.desc}</p>
          <div class="popular-footer">
            <span class="diet-indicator">
              <span class="diet-dot ${item.veg ? 'veg' : 'non-veg'}"></span>
              ${item.veg ? 'veg' : 'non-veg'}
            </span>
            <button class="btn btn-secondary" onclick="scrollToMenuAndSelect('${item.category}', '${item.id}')" style="padding: 8px 16px; font-size: 0.75rem;">View Item</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Scroll to Menu and Highlight (Multi-page aware)
function scrollToMenuAndSelect(category, itemId) {
  if (document.getElementById('menu-grid')) {
    // If we are already on the menu page, filter and slide
    selectedCategory = category;
    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.classList.remove('active');
      if (tab.dataset.category === category) {
        tab.classList.add('active');
      }
    });
    renderMenu();

    setTimeout(() => {
      const element = document.getElementById(`menu-card-${itemId}`);
      if (element) {
        element.classList.add('highlight-flash');
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => element.classList.remove('highlight-flash'), 2000);
      }
    }, 300);
  } else {
    // Redirect to menu page with parameters
    window.location.href = `menu.html?category=${encodeURIComponent(category)}&item=${encodeURIComponent(itemId)}`;
  }
}

// --- Render Full Menu (Menu page only) ---
function renderMenu() {
  if (!menuGrid) return;

  const filtered = MENU_DATA.filter(item => {
    // Category check
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    // Search keyword check
    if (searchKeyword && !item.name.toLowerCase().includes(searchKeyword) && !item.desc.toLowerCase().includes(searchKeyword)) {
      return false;
    }
    // Veg only check
    if (isVegOnly && !item.veg) {
      return false;
    }
    // Non-veg only check
    if (isNonVegOnly && item.veg) {
      return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    menuGrid.style.display = 'none';
    if (menuEmpty) menuEmpty.style.display = 'block';
  } else {
    menuGrid.style.display = 'grid';
    if (menuEmpty) menuEmpty.style.display = 'none';
    
    menuGrid.innerHTML = filtered.map(item => {
      const isPizza = typeof item.price === 'object';
      let priceDisplay = '';
      let optionsHtml = '';
      
      if (isPizza) {
        priceDisplay = `₹${item.price['7"']}`;
        optionsHtml = `
          <div class="menu-options">
            <div class="size-selectors">
              <span>Size:</span>
              <button class="size-btn active" onclick="changeCardSize(this, '7\"', ${item.price['7"']})">7"</button>
              <button class="size-btn" onclick="changeCardSize(this, '10\"', ${item.price['10"']})">10"</button>
            </div>
          </div>
        `;
      } else {
        priceDisplay = `₹${item.price}`;
      }

      return `
        <div class="menu-card" id="menu-card-${item.id}">
          <div class="menu-img-container">
            <img src="${item.image}" alt="${item.name}" class="menu-img" loading="lazy">
          </div>
          <div class="menu-details">
            <div class="menu-header">
              <h3 class="menu-title">${item.name}</h3>
              <span class="menu-price" id="price-val-${item.id}">${priceDisplay}</span>
            </div>
            <p class="menu-desc">${item.desc}</p>
            ${optionsHtml}
            <div class="menu-footer">
              <span class="diet-indicator">
                <span class="diet-dot ${item.veg ? 'veg' : 'non-veg'}"></span>
                ${item.veg ? 'veg' : 'non-veg'}
              </span>
              <button class="add-to-cart-btn" onclick="addToCartClick('${item.id}')" aria-label="Add to cart">
                <i class="fa-solid fa-plus"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
}

// Pizza Size Toggle in Card
function changeCardSize(button, size, price) {
  const selectors = button.parentElement.querySelectorAll('.size-btn');
  selectors.forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');
  
  const card = button.closest('.menu-card');
  const priceId = card.querySelector('.menu-price');
  priceId.textContent = `₹${price}`;
  priceId.dataset.selectedSize = size;
}

// Click add to cart
function addToCartClick(itemId) {
  const item = MENU_DATA.find(i => i.id === itemId);
  if (!item) return;

  const card = document.getElementById(`menu-card-${itemId}`);
  let size = 'Standard';
  let price = item.price;

  if (typeof item.price === 'object') {
    const sizeBtn = card.querySelector('.size-btn.active');
    size = sizeBtn ? sizeBtn.textContent : '7"';
    price = item.price[size];
  }

  addToCart(item, size, price);

  // Micro-interaction animation bounce on header cart count
  const cartBtn = document.getElementById('cart-toggle');
  if (cartBtn) {
    cartBtn.classList.add('highlight-bounce');
    setTimeout(() => cartBtn.classList.remove('highlight-bounce'), 600);
  }
}

// --- Cart Operations ---
function addToCart(item, size, price) {
  const existingIndex = cart.findIndex(c => c.id === item.id && c.size === size);
  
  if (existingIndex > -1) {
    cart[existingIndex].quantity += 1;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      size: size,
      price: price,
      veg: item.veg,
      quantity: 1,
      image: item.image
    });
  }

  saveCart();
  updateCartUI();
  
  // Automatically slide open the cart to guide the customer
  toggleCart(true);
}

function updateCartQuantity(id, size, change) {
  const index = cart.findIndex(c => c.id === id && c.size === size);
  if (index === -1) return;

  cart[index].quantity += change;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(id, size) {
  cart = cart.filter(c => !(c.id === id && c.size === size));
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('verve_cart', JSON.stringify(cart));
}

function toggleCart(forceOpen = null) {
  const isOpen = cartDrawer.classList.contains('active');
  
  if (forceOpen === true || (forceOpen === null && !isOpen)) {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; 
  } else {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function updateCartUI() {
  if (!cartCount) return;

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalCount;
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-basket-shopping empty-icon"></i>
        <p>Your cart is empty</p>
        <button class="btn btn-secondary" onclick="handleExploreMenuClick()">Explore Menu</button>
      </div>
    `;
    if (cartFooter) cartFooter.style.display = 'none';
  } else {
    if (cartFooter) cartFooter.style.display = 'block';
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotalPrice) cartTotalPrice.textContent = `₹${subtotal}`;
    
    cartItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-details">
          <h4 class="cart-item-title">${item.name}</h4>
          <span class="cart-item-customization">${item.size !== 'Standard' ? `Size: ${item.size}` : ''}</span>
          <div class="cart-item-price">₹${item.price}</div>
        </div>
        <div class="cart-item-actions">
          <div class="quantity-controls">
            <button class="qty-btn" onclick="updateCartQuantity('${item.id}', '${item.size}', -1)" aria-label="Decrease quantity">-</button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn" onclick="updateCartQuantity('${item.id}', '${item.size}', 1)" aria-label="Increase quantity">+</button>
          </div>
          <button class="remove-item-btn" onclick="removeFromCart('${item.id}', '${item.size}')" aria-label="Remove item">
            <i class="fa-regular fa-trash-can"></i>
          </button>
        </div>
      </div>
    `).join('');
  }
}

function handleExploreMenuClick() {
  toggleCart();
  window.location.href = 'menu.html';
}

// --- Zomato Redirect Checkout ---
function redirectToZomato() {
  const zomatoUrl = "https://www.zomato.com/ncr/verve-cafe-sector-102-gurgaon/order";
  
  // Clear cart and UI state
  localStorage.removeItem('verve_cart');
  cart = [];
  updateCartUI();
  toggleCart(false);

  // Redirect to Zomato in a new tab
  window.open(zomatoUrl, '_blank');
}

// --- Testimonials Carousel (Home page only) ---
function setReviewSlide(slideIndex) {
  const track = document.getElementById('reviews-track');
  if (!track) return;

  const dots = document.querySelectorAll('#reviews-nav .nav-dot');
  activeReviewSlide = slideIndex;
  
  const offset = -slideIndex * 100;
  track.style.transform = `translateX(${offset}%)`;
  
  dots.forEach(dot => dot.classList.remove('active'));
  if (dots[slideIndex]) dots[slideIndex].classList.add('active');
}

function startAutoReviews() {
  if (!document.getElementById('reviews-track')) return;

  setInterval(() => {
    activeReviewSlide = (activeReviewSlide + 1) % 3;
    setReviewSlide(activeReviewSlide);
  }, 6000);
}

// --- Lightbox Modal functions ---
function openLightbox(imgSrc, caption) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  
  if (lightbox && lightboxImg) {
    lightboxImg.src = imgSrc;
    lightboxImg.alt = caption;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// --- Contact Form Submission ---
function handleContactSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('form-name').value;
  alert(`Thank you, ${name}! Your feedback message has been sent successfully. We will get back to you shortly.`);
  document.getElementById('contact-form').reset();
}
