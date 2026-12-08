// Контент магазина «Wonderfur» (Санкт-Петербург) — та же логика, что у nateria-shop.
// Ассортимент, штрихкоды и цены (МРЦ, руб.) — из «Крокет прайс для вас (1).xlsx», лист 1 (действует с 02.03.2026).
// Составы и пищевая ценность — лист 3 того же файла. Фото упаковок — из того же прайса.
// Производитель — ООО «КРОКЕТ», г. Новосибирск (crocat.ru). Hasti, Krispy и «Лакомый» на сайт не выводим.

export const BASE = import.meta.env.BASE_URL // '/wonderfur-shop/'
export const SITE = import.meta.env.VITE_SITE_URL || 'https://kirgor32-lgtm.github.io/wonderfur-shop' // без слэша в конце
// Если у товара есть фото из CRM — берём первое (photos заполняется ниже, после списка товаров)
const photos = {}
export const img = (name) => photos[name] || `${BASE}img/p/${name}.webp`
import generatedPrices from './prices.generated.json'
import generatedArticles from './articles.generated.json'
import { catalogEntries, catalogWasSynced } from './crm-catalog.js'

// ⚠️ ЗАГЛУШКИ — заменить перед запуском (поиск: «ЗАГЛУШКА»)
export const contacts = {
  phone: '+7 (812) 765-26-05',
  phoneHref: 'tel:+78127652605',
  email: 'zoopolka@bk.ru',
  telegram: 'https://t.me/Wonderfurshop_bot', // бот магазина, подключён к CRM
  max: 'https://max.ru/id781718689815_bot',
  hours: 'ежедневно 9:00–21:00',
  city: 'Санкт-Петербург',
  demo: false, // действующий городской номер, включаем телефон в микроразметку
}
// Реквизиты продавца: обязательны по Правилам продажи дистанционным способом (ПП РФ № 2463)
// Источник: лист записи ЕГРИП (Р60009) и выписка ЕГРН от 19.11.2026
export const seller = {
  name: 'ИП Городничева Анастасия Алексеевна',
  ogrn: '326784700435224', // ОГРНИП
  inn: '781718689815',
  address: 'г. Санкт-Петербург',
  reg: 'Зарегистрирована 19.11.2026 Межрайонной ИФНС России № 15 по Санкт-Петербургу',
}

export const declaration = '' // ЗАГЛУШКА: номер декларации ЕАЭС — запросить у КРОКЕТ
export const manufacturer = 'ООО «КРОКЕТ», г. Новосибирск, Россия'

export const products = [
  {
    id: 'cat-sterile-turkey-lamb', slug: 'dlya-sterilizovannyh-koshek-indejka-i-yagnenok', kind: 'cat', age: 'adult', ageLabel: 'стерилизованные кошки',
    line: 'Wonderfur', code: 'K', taste: 'индейка и ягнёнок',
    name: 'Для стерилизованных кошек с индейкой и ягнёнком',
    short: 'корм для стерилизованных кошек с индейкой и ягнёнком',
    bg: '',
    weights: [{ w: '400 г', price: 575, gtin: '4673741958037' }, { w: '2 кг', price: 2387, gtin: '4673741958082' }, { w: '5 кг', price: 4938, gtin: '4673741958501' }],
    text: 'Рецепт для кошек после стерилизации: не менее 44% мясных ингредиентов, L-карнитин, хондропротекторы, пребиотик МОС и масло лосося.',
    more: 'После стерилизации энергии кошке обычно нужно меньше, а аппетит растёт. Следите за весом и корректируйте порцию по таблице на упаковке. На новый корм переводите постепенно, за 7–10 дней.',
    composition: {
      top: 'Мясо индейки и ягнёнка не менее 44% (в том числе ягнёнка 5%)',
      full: 'Мясо сушёное и измельченное индейки и ягненка не менее 44% (в том числе ягнёнка 5%), ячмень, рис (12%), животный жир (10%), отруби злаковых (источник природного фосфора и клетчатки), лён, горох, гидролизат куриного белка, растительное масло, масло лосося (0,5%), пребиотик МОС, морковь, свекла, яйцо куриное, хондропротекторы (0,1%), L-карнитин, таурин, яблоко, ламинария, плоды шиповника, клюквы, черники, Юкка Шидигера, экстракты цикория, алтея и ромашки',
      analysis: { protein: '34%', fat: '16%', fiber: '1,8%', ash: '8%', calcium: '1,5%', phosphorus: '1,1%', kcal: 400 },
    },
  },
  {
    id: 'cat-sterile-turkey-veal', slug: 'dlya-sterilizovannyh-koshek-indejka-i-telyatina', kind: 'cat', age: 'adult', ageLabel: 'стерилизованные кошки',
    line: 'Wonderfur', code: 'D', taste: 'индейка и телятина',
    name: 'Для стерилизованных кошек с индейкой и телятиной',
    short: 'корм для стерилизованных кошек с индейкой и телятиной',
    bg: '',
    weights: [{ w: '400 г', price: 554, gtin: '4673741958020' }, { w: '2 кг', price: 2280, gtin: '4673741958075' }, { w: '5 кг', price: 4715, gtin: '4673741958532' }],
    text: 'Рецепт для стерилизованных кошек с индейкой и телятиной: не менее 41% мясных ингредиентов, L-карнитин, таурин и хондропротекторы.',
    more: 'Подходит для ежедневного кормления взрослых кошек после стерилизации или кастрации. Порцию считайте по таблице на упаковке и следите за весом питомца.',
    composition: {
      top: 'Мясо индейки и телятины не менее 41% (в том числе телятины 5%)',
      full: 'Мясо сушёное и измельченное индейки и телятины не менее 41% (в том числе телятины 5%), ячмень, рис (12%), животный жир (10%), отруби злаковых (источник природного фосфора и клетчатки), лён, горох, гидролизат куриного белка, растительное масло, масло лосося (0,5%), пребиотик МОС, морковь, свекла, яйцо куриное, хондропротекторы (0,1%), L-карнитин, таурин, яблоко, ламинария, плоды шиповника, клюквы, черники, Юкка Шидигера, экстракты цикория, алтея и ромашки',
      analysis: { protein: '34%', fat: '16%', fiber: '1,8%', ash: '8%', calcium: '1,6%', phosphorus: '1,1%', kcal: 400 },
    },
  },
  {
    id: 'cat-sterile-turkey-chicken', slug: 'dlya-sterilizovannyh-koshek-indejka-i-kurica', kind: 'cat', age: 'adult', ageLabel: 'стерилизованные кошки',
    line: 'Wonderfur', code: 'F', taste: 'индейка и курица',
    name: 'Для стерилизованных кошек с индейкой и курицей',
    short: 'корм для стерилизованных кошек с индейкой и курицей',
    bg: '',
    weights: [{ w: '400 г', price: 551, gtin: '4673741958006' }, { w: '2 кг', price: 2270, gtin: '4673741958112' }, { w: '5 кг', price: 4690, gtin: '4673741958549' }],
    text: 'Рецепт для стерилизованных кошек с индейкой и курицей: не менее 41% мясных ингредиентов, жира 14% — меньше, чем в других рецептах линейки.',
    more: 'Хороший вариант для кошек, которым привычен вкус птицы. Переводите на новый корм постепенно, за 7–10 дней, подмешивая его к привычному.',
    composition: {
      top: 'Мясо индейки и курицы не менее 41% (в том числе курицы 14%)',
      full: 'Мясо сушёное и измельченное индейки и курицы не менее 41% (в том числе курицы 14%), ячмень, рис (12%), животный жир (10%), отруби злаковых (источник природного фосфора и клетчатки), лён, гидролизат куриного белка, горох, растительное масло, масло лосося (0,5%), яйцо куриное, пребиотик МОС, морковь, свекла, хондропротекторы (0,1%), L-карнитин, таурин, яблоко, ламинария, плоды шиповника, клюквы, черники, цикорий, Юкка Шидигера, экстракты алтея и ромашки',
      analysis: { protein: '34%', fat: '14%', fiber: '2,2%', ash: '6,5%', calcium: '1,6%', phosphorus: '1,1%', kcal: 415 },
    },
  },
  {
    id: 'cat-sterile-turkey-duck', slug: 'dlya-sterilizovannyh-koshek-indejka-i-utka', kind: 'cat', age: 'adult', ageLabel: 'стерилизованные кошки',
    line: 'Wonderfur', code: 'M', taste: 'индейка и утка',
    name: 'Для стерилизованных кошек с индейкой и уткой',
    short: 'корм для стерилизованных кошек с индейкой и уткой',
    bg: '',
    weights: [{ w: '400 г', price: 660, gtin: '4603741956399' }, { w: '2 кг', price: 2730, gtin: '4603741956405' }, { w: '5 кг', price: 5156, gtin: '4603741956412' }],
    text: 'Самый мясной рецепт линейки: 46% мяса индейки и утки. С пробиотиком Муцинол, пребиотиком МОС, глюкозамином и хондроитином.',
    more: 'Wonderfur для взрослых стерилизованных кошек. Порцию считайте по таблице на упаковке, на новый корм переводите за 7–10 дней.',
    composition: {
      top: 'Мясо индейки и утки 46% (индейки 28%, утки 18%)',
      full: 'Высушенное и измельченное мясо индейки и утки 46% (индейки 28%, утки 18%), рис (20%), животный жир (9%), картофель сушеный, лен, свекла, желтый горох, гидролизованное мясо утки, гидролизат куриной печени, гидролизат животного белка, витамины, масло лосося, подсолнечное масло, дегидрированное куриное яйцо, пребиотик МОС, холин, таурин, пробиотик Муцинол, глюкозамин и хондроитин, клюква, экстракты календулы и цикория',
      analysis: { protein: '34%', fat: '17%', fiber: '2,6%', ash: '6%', calcium: '1,4%', phosphorus: '0,8%', kcal: 410 },
    },
  },
  {
    id: 'cat-sterile-turkey-fish', slug: 'dlya-sterilizovannyh-koshek-indejka-i-belaya-ryba', kind: 'cat', age: 'adult', ageLabel: 'стерилизованные кошки',
    line: 'Wonderfur', code: '', taste: 'индейка и белая рыба',
    name: 'Для стерилизованных кошек с индейкой и белой рыбой',
    short: 'корм для стерилизованных кошек с индейкой и белой рыбой',
    bg: '',
    weights: [{ w: '400 г', price: 660, gtin: '4603741956634' }, { w: '2 кг', price: 2730, gtin: '4603741956627' }, { w: '5 кг', price: 5700, gtin: '4603741956641' }],
    text: 'Рецепт с индейкой и белой рыбой для стерилизованных кошек: 43% мясных ингредиентов, L-карнитин, пробиотик Муцинол, глюкозамин и хондроитин.',
    more: 'Для кошек, которым нравится вкус рыбы. Переводите на новый корм постепенно, за 7–10 дней, и следите за весом после стерилизации.',
    composition: {
      top: 'Мясо индейки и рыбы 43% (индейки 31%, рыбы 12%)',
      full: 'Высушенное и измельченное мясо индейки и рыбы 43% (индейки 31%, рыбы 12%), рис (23%), животный жир (8%), картофель сушеный, лен, жом свеклы, желтый горох, гидролизат куриной печени, гидролизат животного белка, витамины, масло лосося, подсолнечное масло, дегидрированное куриное яйцо, холин, пребиотик МОС, таурин, пробиотик Муцинол, L-карнитин, яблоко сушеное, глюкозамин и хондроитин, Юкка Шидигера, клюква, черника, экстракты календулы и цикория',
      analysis: { protein: '34%', fat: '16%', fiber: '4%', ash: '8%', calcium: '1,4%', phosphorus: '1%', kcal: 390 },
    },
  },
  {
    id: 'cat-urinary', slug: 'urinary-dlya-koshek-pri-mkb', kind: 'cat', age: 'adult', ageLabel: 'кошки с МКБ струвитного типа',
    line: 'Wonderfur', code: '', taste: 'утка и курица',
    name: 'Urinary для взрослых кошек при МКБ струвитного типа',
    short: 'корм для кошек при мочекаменной болезни струвитного типа',
    bg: '',
    weights: [{ w: '400 г', price: 675, gtin: '4603741956689' }, { w: '2 кг', price: 2760, gtin: '4603741956672' }, { w: '5 кг', price: 5720, gtin: '4603741956726' }],
    text: 'Рацион для взрослых кошек при мочекаменной болезни струвитного типа. Подкисляет мочу: DL-метионин, хлорид аммония и клюква.',
    more: 'Рационы при МКБ подбирает ветеринарный врач по результатам анализов. Перед переводом кошки на этот корм проконсультируйтесь со специалистом.',
    composition: {
      top: 'Мясо птицы 23% (утки 12%, курицы 11%)',
      full: 'Кукурузный глютен, высушенное и измельченное мясо птицы 23% (утки 12%, курицы 11%), рис, овёс, жиры и масла (9%), мякоть свеклы, гидролизат мяса утки, лен, горох, гидролизат куриной печени, гидролизат животного белка, хлорид калия (1,23%), дегидрированные куриные яйца, витамины, минералы, хлорид аммония, DL-метионин, пребиотик МОС, таурин, холин, соль пищевая, глюкозамин, консерванты, антиокислитель, L-карнитин, клюква, экстракт цикория, экстракт календулы, черника, экстракт хвоща полевого, экстракт золотарника. Добавка для подкисления мочи: DL-метионин 2450 мг/кг, хлорид аммония 3500 мг/кг, клюква сушеная 350 мг/кг',
      analysis: { protein: '35%', fat: '11%', fiber: '3%', ash: '6,5%', calcium: '0,97%', phosphorus: '0,73%', kcal: 380 },
    },
  },
  {
    id: 'cat-kitten-turkey-chicken', slug: 'dlya-kotyat-indejka-i-kurica', kind: 'cat', age: 'young', ageLabel: 'котята',
    line: 'Wonderfur', code: '', taste: 'индейка и курица',
    name: 'Для котят с индейкой и курицей',
    short: 'корм для котят с индейкой и курицей',
    bg: '',
    weights: [{ w: '400 г', price: 615, gtin: '4603741956573' }, { w: '2 кг', price: 2510, gtin: '4603741956580' }, { w: '5 кг', price: 5200, gtin: '4603741956597' }],
    text: 'Рецепт для котят: 40% мяса индейки и курицы, белка 35%, жира 17%. С маслом лосося, таурином и пробиотиком Муцинол.',
    more: 'Котятам нужно больше белка и энергии на килограмм веса, чем взрослым кошкам. Порцию считайте по таблице на упаковке и пересчитывайте по весу котёнка каждые 2–3 недели.',
    composition: {
      top: 'Мясо индейки и курицы 40% (индейки 26%, курицы 14%)',
      full: 'Мясо высушённое и измельченное индейки и курицы вместе 40% (в том числе индейки 26%, курицы 14%), рис (18%), ячмень, животный жир (10%), горох, лён, мякоть свёклы, гидролизат куриной печени, яйцо куриное, гидролизат животного белка, премиксы, масло лосося (0,7%), минералы, холин, пребиотик МОС, хлорид калия, таурин, глюкозамин, соль пищевая, хондроитин, пробиотик Муцинол, сушёное яблоко, куркума, Юкка Шидигера, шиповник, клюква, черника, экстракт цикория',
      analysis: { protein: '35%', fat: '17%', fiber: '2,5%', ash: '7%', calcium: '1,5%', phosphorus: '1%', kcal: 405 },
    },
  },
  {
    id: 'dog-lamb-rice', slug: 'dlya-sobak-yagnenok-i-ris', kind: 'dog', age: 'adult', ageLabel: 'взрослые собаки',
    line: 'Wonderfur', code: 'A', taste: 'ягнёнок и рис',
    name: 'Для взрослых собак с ягнёнком и рисом',
    short: 'корм для взрослых собак с ягнёнком и рисом',
    bg: '',
    weights: [{ w: '800 г', price: 837, gtin: '4673741958013' }, { w: '3 кг', price: 2738, gtin: '4673741958068' }, { w: '10 кг', price: 7816, gtin: '4673741958556' }],
    text: 'Рецепт для взрослых собак всех пород с ягнёнком и рисом: хондропротекторы, L-карнитин, масло лосося и пребиотик МОС.',
    more: 'Фасовки 800 г, 3 и 10 кг — крупная упаковка выгоднее в пересчёте на килограмм. Переводите на новый корм постепенно, за 7–10 дней.',
    composition: {
      top: 'Мясо ягнёнка и индейки не менее 25% (в том числе индейки 10%)',
      full: 'Мясо сушёное и измельченное ягненка и индейки не менее 25% (в том числе индейки 10%), ячмень, рис (15%), отруби злаковых (источник природного фосфора и клетчатки), животный жир (14%), лён, горох, гидролизат говяжьей печени, растительное масло, масло лосося (0,5%), пребиотик МОС, яйцо куриное, морковь, свекла, хондропротекторы (0,1%), L-карнитин, яблоко, Юкка Шидигера, кора дуба, плоды шиповника, черники, клюквы, экстракты алтея, ромашки, календулы и цикория',
      analysis: { protein: '26%', fat: '14%', fiber: '2,5%', ash: '5,5%', calcium: '1%', phosphorus: '0,8%', kcal: 400 },
    },
  },
  {
    id: 'dog-turkey-rice', slug: 'dlya-sobak-indejka-i-ris', kind: 'dog', age: 'adult', ageLabel: 'взрослые собаки',
    line: 'Wonderfur', code: 'V', taste: 'индейка и рис',
    name: 'Для взрослых собак с индейкой и рисом',
    short: 'корм для взрослых собак с индейкой и рисом',
    bg: '',
    weights: [{ w: '800 г', price: 837, gtin: '4673741958051' }, { w: '3 кг', price: 2617, gtin: '4673741958105' }, { w: '10 кг', price: 7439, gtin: '4673741958518' }],
    text: 'Рецепт для взрослых собак всех пород с индейкой и рисом: хондропротекторы, L-карнитин, масло лосося, ягоды и травы.',
    more: 'Подходит для ежедневного кормления взрослых собак. Порцию считайте по весу собаки по таблице на упаковке.',
    composition: {
      top: 'Мясо индейки и говядины не менее 24% (в том числе говядины 8%)',
      full: 'Мясо сушёное и измельченное индейки и говядины не менее 24% (в том числе говядины 8%), ячмень, рис (14%), отруби злаковых (источник природного фосфора и клетчатки), животный жир (12%), лён, горох, гидролизат говяжьей печени, растительное масло, масло лосося (0,5%), пребиотик МОС, яйцо куриное, морковь, свекла, хондропротекторы (0,1%), L-карнитин, яблоко, Юкка Шидигера, кора дуба, плоды шиповника, черники, клюквы, экстракты алтея, ромашки, календулы и цикория',
      analysis: { protein: '26%', fat: '15%', fiber: '2,2%', ash: '5,5%', calcium: '1%', phosphorus: '0,8%', kcal: 403 },
    },
  },
  {
    id: 'dog-beef-rice', slug: 'dlya-sobak-govyadina-i-ris', kind: 'dog', age: 'adult', ageLabel: 'взрослые собаки',
    line: 'Wonderfur', code: 'P', taste: 'говядина и рис',
    name: 'Для взрослых собак с говядиной и рисом',
    short: 'корм для взрослых собак с говядиной и рисом',
    bg: '',
    weights: [{ w: '800 г', price: 848, gtin: '4673741958044' }, { w: '3 кг', price: 2666, gtin: '4673741958099' }, { w: '10 кг', price: 7574, gtin: '4673741958525' }],
    text: 'Рецепт для взрослых собак всех пород с говядиной и рисом: гидролизат говяжьей печени, хондропротекторы, L-карнитин и масло лосося.',
    more: 'Для собак, которые любят говядину. Переводите на новый корм постепенно, за 7–10 дней, подмешивая его к привычному.',
    composition: {
      top: 'Мясо говядины и индейки не менее 22% (в том числе индейки 10%)',
      full: 'Мясо сушёное и измельченное говядины и индейки не менее 22% (в том числе индейки 10%), ячмень, рис (15%), отруби злаковых (источник природного фосфора и клетчатки), животный жир (14%), лён, горох, гидролизат говяжьей печени, растительное масло, масло лосося (0,5%), пребиотик МОС, яйцо куриное, морковь, свекла, хондропротекторы (0,1%), L-карнитин, яблоко, Юкка Шидигера, кора дуба, плоды шиповника, черники, клюквы, экстракты алтея, ромашки, календулы и цикория',
      analysis: { protein: '26%', fat: '15%', fiber: '2,5%', ash: '5,5%', calcium: '1%', phosphorus: '0,8%', kcal: 403 },
    },
  },
  {
    id: 'dog-small-turkey-potato', slug: 'dlya-sobak-melkih-porod-indejka-i-kartofel', kind: 'dog', age: 'adult', ageLabel: 'собаки мелких пород',
    line: 'Wonderfur', code: 'B', taste: 'индейка и картофель',
    name: 'Для собак мелких пород с индейкой и картофелем',
    short: 'корм для собак мелких пород с индейкой и картофелем',
    bg: '',
    weights: [{ w: '400 г', price: 623, gtin: '4673741958358' }, { w: '2 кг', price: 2335, gtin: '4673741958365' }, { w: '5 кг', price: 4753, gtin: '4673741958372' }],
    text: 'Рецепт для взрослых собак мелких пород: 35% мяса индейки, картофель, таурин, L-карнитин и хондропротекторы.',
    more: 'Маленьким собакам нужно больше энергии на килограмм веса, чем крупным. Взвешивайте собаку раз в две недели и корректируйте порцию на 10%, если вес уходит.',
    composition: {
      top: 'Мясо индейки 35%',
      full: 'Высушенное и измельченное мясо индейки (35%), рис, мякоть свеклы, животный жир (10%), картофель сушеный (9%), лён, желтый горох, гидролизат говяжьей печени, масло подсолнечное, яичный порошок, витамины, минералы, масло лосося, пребиотик МОС, сушеная морковь, таурин, L-карнитин, хондропротекторы, сушеное яблоко, Юкка Шидигера, кора дуба, шиповник, клюква, черника, ламинария, экстракты цикория и календулы',
      analysis: { protein: '28%', fat: '17%', fiber: '3%', ash: '7%', calcium: '1,3%', phosphorus: '0,9%', kcal: 404 },
    },
  },
  {
    id: 'dog-small-chicken-potato', slug: 'dlya-sobak-melkih-porod-kurica-i-kartofel', kind: 'dog', age: 'adult', ageLabel: 'собаки мелких пород',
    line: 'Wonderfur', code: 'C', taste: 'курица и картофель',
    name: 'Для собак мелких пород с курицей и картофелем',
    short: 'корм для собак мелких пород с курицей и картофелем',
    bg: '',
    weights: [{ w: '400 г', price: 602, gtin: '4603741956016' }, { w: '2 кг', price: 2231, gtin: '4603741956023' }, { w: '5 кг', price: 4524, gtin: '4603741956030' }],
    text: 'Рецепт для взрослых собак мелких пород: 35% мяса курицы, картофель, таурин, L-карнитин и хондропротекторы.',
    more: 'Тот же состав, что у рецепта с индейкой, но на курице — удобно чередовать вкусы. Порцию считайте по таблице на упаковке.',
    composition: {
      top: 'Мясо курицы 35%',
      full: 'Высушенное и измельченное мясо курицы (35%), рис, мякоть свеклы, животный жир (10%), картофель сушеный (9%), лён, желтый горох, гидролизат говяжьей печени, масло подсолнечное, яичный порошок, витамины, минералы, масло лосося, пребиотик МОС, сушеная морковь, таурин, L-карнитин, хондропротекторы, сушеное яблоко, Юкка Шидигера, кора дуба, шиповник, клюква, черника, ламинария, экстракты цикория и календулы',
      analysis: { protein: '28%', fat: '17%', fiber: '3%', ash: '7%', calcium: '1,3%', phosphorus: '0,9%', kcal: 404 },
    },
  },
  {
    id: 'dog-small-turkey-fish', slug: 'dlya-sobak-melkih-porod-indejka-i-belaya-ryba', kind: 'dog', age: 'adult', ageLabel: 'собаки мелких пород',
    line: 'Wonderfur', code: '', taste: 'индейка и белая рыба',
    name: 'Для собак мелких пород с индейкой и белой рыбой',
    short: 'корм для собак мелких пород с индейкой и белой рыбой',
    bg: '',
    weights: [{ w: '400 г', price: 590, gtin: '4603741956665' }, { w: '2 кг', price: 2140, gtin: '4603741956658' }, { w: '5 кг', price: 4780, gtin: '4603741956696' }],
    text: 'Рецепт для взрослых собак мелких пород с индейкой и белой рыбой: глюкозамин и хондроитин, таурин, L-карнитин, масло лосося.',
    more: 'Wonderfur для маленьких собак. Переводите на новый корм постепенно, за 7–10 дней.',
    composition: {
      top: 'Мясо индейки и белой рыбы не менее 30% (индейки 21%, белой рыбы 9%)',
      full: 'Мясо сушёное и измельченное индейки и белой рыбы не менее 30% (в том числе индейки 21% и белой рыбы 9%), рис, мякоть свеклы, картофель, животный жир (9,5%), лён, горох, гидролизат говяжьей печени, минералы, растительное масло, витамины, яйцо куриное дегидрированное, масло лосося (0,5%), пребиотик МОС, холин, глюкозамин и хондроитин, таурин, L-карнитин, яблоко сушенное, Юкка Шидигера, кора дуба, черника, клюква, ламинария, экстракты алтея, ромашки, календулы и цикория',
      analysis: { protein: '26%', fat: '15%', fiber: '4,7%', ash: '6,5%', calcium: '1,4%', phosphorus: '1%', kcal: 388 },
    },
  },
  {
    id: 'dog-puppy-turkey-rice', slug: 'dlya-shchenkov-indejka-i-ris', kind: 'dog', age: 'young', ageLabel: 'щенки мелких и средних пород',
    line: 'Wonderfur', code: '', taste: 'индейка и рис',
    name: 'Для щенков мелких и средних пород с индейкой и рисом',
    short: 'корм для щенков мелких и средних пород с индейкой и рисом',
    bg: '',
    weights: [{ w: '400 г', price: 590, gtin: '4603741956603' }, { w: '2 кг', price: 2310, gtin: '4603741956610' }, { w: '5 кг', price: 4790, gtin: '4603741956214' }],
    text: 'Рецепт для щенков мелких и средних пород: 35% мяса индейки, белка 28%, жира 17%. С хондропротекторами и маслом лосося.',
    more: 'Щенкам нужно больше энергии, чем взрослым собакам. Порцию считайте по таблице на упаковке и пересчитывайте по весу щенка каждые 2–3 недели.',
    composition: {
      top: 'Мясо индейки 35%',
      full: 'Высушенное и измельченное мясо индейки (35%), отруби пшеничные (источник клетчатки и природного фосфора), рис, животный жир, ячмень, лён, гидролизат животного белка, желтый горох, масло подсолнечное, витамины, минералы, дегидрированные куриные яйца, масло лосося, пребиотик МОС, холина хлорид, хондропротекторы, сушеная морковь, яблоко, сушеная свекла, Юкка Шидигера, кора дуба, шиповник, клюква, черника, ламинария, экстракты цикория, алтея, ромашки и календулы',
      analysis: { protein: '28%', fat: '17%', fiber: '2,5%', ash: '6%', calcium: '1,3%', phosphorus: '1%', kcal: 410 },
    },
  },
]

// Разделы каталога. В CRM в карточке товара выбирается «Раздел на сайте» — по нему товар попадает в подборку
// (страница «Стерилизованным», «Котятам»…), а тексты сайта сами пересчитывают, сколько каких рецептов.
// Если раздел в CRM не выбран — определяем по возрасту и тексту «Для кого».
export const SECTIONS = {
  sterile: { kind: 'cat', age: 'adult', label: 'взрослые кошки, в том числе стерилизованные', one: 'для взрослых кошек, в том числе стерилизованных', many: 'для взрослых кошек, в том числе стерилизованных', dat: 'взрослым кошкам, включая стерилизованных', gen: 'для стерилизованных и взрослых нестерилизованных кошек' },
  kitten: { kind: 'cat', age: 'young', label: 'котята', one: 'для котят', many: 'для котят', dat: 'котятам', gen: 'для котят' },
  urinary: { kind: 'cat', age: 'adult', label: 'кошки с МКБ струвитного типа', one: 'Urinary при МКБ струвитного типа', many: 'при МКБ струвитного типа', dat: 'при МКБ струвитного типа', gen: 'при МКБ' },
  'cat-adult': { kind: 'cat', age: 'adult', label: 'взрослые кошки', one: 'для взрослых кошек', many: 'для взрослых кошек', dat: 'взрослым кошкам', gen: 'для взрослых кошек' },
  'dog-adult': { kind: 'dog', age: 'adult', label: 'взрослые собаки', one: 'для взрослых собак всех пород', many: 'для взрослых собак всех пород', dat: 'взрослым всех пород', gen: 'для собак всех пород' },
  small: { kind: 'dog', age: 'adult', label: 'собаки мелких пород', one: 'для мелких пород', many: 'для мелких пород', dat: 'мелким породам', gen: 'для мелких пород' },
  puppy: { kind: 'dog', age: 'young', label: 'щенки', one: 'для щенков', many: 'для щенков', dat: 'щенкам', gen: 'для щенков' },
}
const guessSection = (p) => p.kind === 'cat'
  ? (p.age === 'young' ? 'kitten' : /МКБ/i.test(p.ageLabel) ? 'urinary' : /стерилиз/i.test(p.ageLabel) ? 'sterile' : 'cat-adult')
  : (p.age === 'young' ? 'puppy' : /мелк/i.test(p.ageLabel) ? 'small' : 'dog-adult')
// адрес страницы из названия, если в CRM его не заполнили
const TR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'j', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' }
const slugify = (t) => String(t).toLowerCase().replace(/[а-яё]/g, (ch) => TR[ch] ?? '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80)

// Карточка товара приходит из CRM (вкладка «Товары» → «Карточка для сайта»): цена, фасовки, категория, раздел,
// тексты, состав и фото (до 10, по порядку). См. scripts/fetch-crm-prices.mjs — запускается перед сборкой,
// а на сервере CRM сама запускает пересборку после каждой правки. Пустое поле в CRM = оставляем текст отсюда.
// Сайт показывает ТОЛЬКО товары из CRM: удалили товар в CRM — он пропал с сайта. Новый товар появляется, если
// в CRM у него есть категория (кошки/собаки), название и хотя бы одна фасовка. «Скрыть с сайта» убирает товар.
{
  const set = (p, key, v) => { if (v !== undefined && v !== null && String(v).trim() !== '') p[key] = v }
  const fromCrm = catalogWasSynced(generatedPrices) // метка отличает успешный пустой каталог от недоступной CRM
  if (fromCrm) for (let i = products.length; i--;) if (!generatedPrices[products[i].id]) products.splice(i, 1)
  for (const [id, g] of catalogEntries(generatedPrices)) {
    let p = products.find((x) => x.id === id)
    const c = g.card
    const preserveProductRoute = p?.canonical_slug || p?.slug
    if (!p) {
      if (!c?.title || !g.weights?.length || !['cat', 'dog'].includes(g.pet_type)) continue
      p = { id, slug: c.slug || slugify(c.title) || id, kind: g.pet_type, age: 'adult', ageLabel: '', line: products[0]?.line || 'Wonderfur', taste: '', name: c.title, short: c.title.toLowerCase(), bg: '', text: '', more: '', composition: null, weights: [], fromCrmOnly: true }
      products.push(p)
    }
    // CRM отдаёт фасовки по алфавиту — ставим по весу: 400 г, 2 кг, 5 кг
    const grams = (w) => { const m = String(w).replace(',', '.').match(/([\d.]+)\s*(кг|г)/i); return m ? Number(m[1]) * (/кг/i.test(m[2]) ? 1000 : 1) : 1e9 }
    if (g.weights?.length) p.weights = [...g.weights].sort((a, b) => grams(a.w) - grams(b.w))
    if (g.pet_type) p.kind = g.pet_type
    if (c) {
      set(p, 'name', c.title); set(p, 'short', c.short); set(p, 'line', c.line); set(p, 'taste', c.taste); set(p, 'age', c.age)
      set(p, 'ageLabel', c.age_label); if (!preserveProductRoute) set(p, 'slug', c.slug); set(p, 'text', c.text); set(p, 'more', c.more)
      set(p, 'catalogTitle', c.title); set(p, 'catalogIntro', c.text)
      set(p, 'foodType', c.food_type); set(p, 'shelfLife', c.shelf_life)
      if (c.composition_full || c.composition_top || Object.values(c.analysis || {}).some(Boolean)) {
        const base = p.composition || { top: '', full: '', analysis: {} }
        const analysis = { ...base.analysis }
        for (const [k, v] of Object.entries(c.analysis || {})) if (v) analysis[k] = v
        p.composition = { top: c.composition_top || base.top, full: c.composition_full || base.full, analysis }
      }
      if (c.hidden) p.hidden = true
      const validSections = [...new Set([c.section, ...(Array.isArray(c.segments) ? c.segments : [])])].filter((section) => SECTIONS[section]?.kind === p.kind)
      if (validSections.length) {
        p.sections = validSections
        p.section = validSections[0]
        p.age = SECTIONS[p.section].age
        if (!String(c.age_label || '').trim()) p.ageLabel = SECTIONS[p.section].label
      }
    }
    if (g.images?.length) { p.images = g.images.map((f) => `img/crm/${f}`); photos[id] = BASE + p.images[0] }
    else if (p.fromCrmOnly) photos[id] = `${BASE}img/no-photo.svg` // фото ещё не загрузили в CRM
  }
  for (let i = products.length; i--;) if (products[i].hidden) products.splice(i, 1)
  for (const p of products) {
    if (!SECTIONS[p.section] || SECTIONS[p.section].kind !== p.kind) p.section = guessSection(p)
    p.sections = [...new Set([p.section, ...(Array.isArray(p.sections) ? p.sections : [])])].filter((section) => SECTIONS[section]?.kind === p.kind)
    if (p.section === 'sterile' && !p.sections.includes('cat-adult')) p.sections.unshift('cat-adult')
    if (!p.ageLabel) p.ageLabel = SECTIONS[p.section].label
  }
  // слаги должны быть уникальны внутри раздела — иначе две карточки на одном адресе
  const seen = new Set()
  for (const p of products) { let sl = p.slug, n = 2; while (seen.has(`${p.kind}/${sl}`)) sl = `${p.slug}-${n++}`; p.slug = sl; seen.add(`${p.kind}/${sl}`) }
}

const fmt = (n) => n.toLocaleString('ru-RU').replace(/\u202f| /g, '\u00a0')
const minOf = (list) => (list.length ? fmt(Math.min(...list.flatMap((p) => p.weights.map((w) => w.price)))) : '—')
const from = (kind) => minOf(products.filter((p) => p.kind === kind))
const count = (kind) => products.filter((p) => p.kind === kind).length
// «1 рецепт», «3 рецепта», «7 рецептов»
export const recipes = (n) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'рецепт' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'рецепта' : 'рецептов'}`
const WORD = ['', '', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять', 'десять']
const andJoin = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} и ${a[a.length - 1]}` : a[0] || '')
const grams = (w) => { const m = String(w).replace(',', '.').match(/([\d.]+)\s*(кг|г)/i); return m ? Number(m[1]) * (/кг/i.test(m[2]) ? 1000 : 1) : 1e9 }
// фасовки товаров списком: «400 г, 2 кг и 5 кг» или «от 400 г до 10 кг», если их много
export const weightsText = (list) => {
  const ws = [...new Set(list.flatMap((p) => p.weights.map((w) => w.w)))].sort((a, b) => grams(a) - grams(b))
  return ws.length > 3 ? `от ${ws[0]} до ${ws[ws.length - 1]}` : andJoin(ws)
}
const sectionsOf = (kind) => Object.keys(SECTIONS).filter((k) => SECTIONS[k].kind === kind).map((k) => [k, products.filter((p) => p.sections?.includes(k)).length]).filter(([, n]) => n)
// «пять для стерилизованных, для котят и Urinary при МКБ струвитного типа»
export const lineup = (kind) => andJoin(sectionsOf(kind).map(([k, n]) => (n > 1 ? `${WORD[n] || n} ${SECTIONS[k].many}` : SECTIONS[k].one)))
// «стерилизованным, котятам и при МКБ струвитного типа»
const lineupDat = (kind) => andJoin(sectionsOf(kind).map(([k]) => SECTIONS[k].dat))
// «для стерилизованных кошек, котят, при МКБ, для собак всех пород, мелких пород и щенков» — для баннера
export const lineupAll = () => andJoin(['cat', 'dog'].flatMap((kind) => sectionsOf(kind).map(([k]) => SECTIONS[k].gen)))
const kindText = (kind, what) => ({
  desc: `Сухой корм Wonderfur для ${what}${lineupDat(kind) ? `: ${lineupDat(kind)}` : ''}. Фасовки ${weightsText(products.filter((p) => p.kind === kind))}. Цены от ${from(kind)} ₽, бесплатная доставка до пунктов 5Post в СПб.`,
  intro: `${recipes(count(kind))} для ${what}${lineup(kind) ? `: ${lineup(kind)}` : ''}. Фасовки ${weightsText(products.filter((p) => p.kind === kind))}. Бесплатная доставка до пунктов выдачи 5Post в Санкт-Петербурге.`,
})
export const kinds = {
  cat: { path: 'koshkam/', menu: 'Кошкам', h1: 'Сухой корм для кошек Wonderfur',
    title: 'Сухой корм для кошек Wonderfur — купить в Санкт-Петербурге', ...kindText('cat', 'кошек') },
  dog: { path: 'sobakam/', menu: 'Собакам', h1: 'Сухой корм для собак Wonderfur',
    title: 'Сухой корм для собак Wonderfur — купить в Санкт-Петербурге', ...kindText('dog', 'собак') },
}
// Подборки внутри разделов — свои страницы с адресом (а не фильтр на главной), чтобы их находили поисковики.
// Состав подборки считается по товарам, поэтому новые/скрытые в CRM товары учитываются сами.
const segOf = (test) => products.filter(test)
const segFrom = (test) => minOf(segOf(test))
const segWeights = (test) => weightsText(segOf(test))
const seg = (o) => ({ ...o, get count() { return segOf(o.test).length }, get from() { return segFrom(o.test) }, get weights() { return segWeights(o.test) } })
export const segments = {
  sterile: seg({ kind: 'cat', path: 'koshkam/sterilizovannym/', menu: 'Стерилизованным', story: 'стерилизованным', img: 'cat-sterile-turkey-lamb',
    test: (p) => p.sections?.includes('sterile') || (p.kind === 'cat' && p.age === 'adult' && /стерилиз/i.test(`${p.ageLabel || ''} ${p.name || ''}`)), h1: 'Корм для стерилизованных и взрослых нестерилизованных кошек Wonderfur', title: 'Корм для стерилизованных и взрослых кошек — купить в СПб', desc: '', what: 'для взрослых кошек, в том числе стерилизованных кошек и кастрированных котов' }),
  kitten: seg({ kind: 'cat', path: 'koshkam/kotyatam/', menu: 'Котятам', story: 'котятам', img: 'cat-kitten-turkey-chicken',
    test: (p) => p.sections?.includes('kitten'), h1: 'Корм для котят Wonderfur', what: 'для котят' }),
  urinary: seg({ kind: 'cat', path: 'koshkam/pri-mkb/', menu: 'При МКБ', story: 'при МКБ', img: 'cat-urinary',
    test: (p) => p.sections?.includes('urinary'), h1: 'Корм Wonderfur Urinary для кошек при МКБ', what: 'для кошек с МКБ струвитного типа' }),
  small: seg({ kind: 'dog', path: 'sobakam/melkim-porodam/', menu: 'Мелким породам', story: 'мелким породам', img: 'dog-small-chicken-potato',
    test: (p) => p.sections?.includes('small'), h1: 'Корм для собак мелких пород Wonderfur', what: 'для взрослых собак мелких пород' }),
  puppy: seg({ kind: 'dog', path: 'sobakam/shchenkam/', menu: 'Щенкам', story: 'щенкам', img: 'dog-puppy-turkey-rice',
    test: (p) => p.sections?.includes('puppy'), h1: 'Корм для щенков Wonderfur', what: 'для щенков' }),
  young: seg({ kind: '', path: 'kotyatam-i-shchenkam/', menu: 'Котятам и щенкам', img: 'cat-kitten-turkey-chicken',
    test: (p) => p.age === 'young', h1: 'Корм для котят и щенков Wonderfur', what: 'для котят и щенков' }),
}
for (const s of Object.values(segments)) {
  s.title = s === segments.sterile ? 'Корм для стерилизованных и взрослых кошек — купить в СПб' : `${s.h1} — купить в Санкт-Петербурге`
  Object.defineProperty(s, 'desc', { get: () => s === segments.sterile
    ? `Рационы Wonderfur подходят стерилизованным и взрослым нестерилизованным кошкам. ${s.count} рецепта, цены от ${s.from} ₽. Бесплатная доставка в Санкт-Петербурге.`
    : `${s.h1}: ${s.count} ${s.count === 1 ? 'рецепт' : s.count < 5 ? 'рецепта' : 'рецептов'}, фасовки ${s.weights}. Цены от ${s.from} ₽, бесплатная доставка до пунктов 5Post в СПб.` })
  Object.defineProperty(s, 'intro', { get: () => `Сухие корма Wonderfur ${s.what}: ${s.count} ${s.count === 1 ? 'рецепт' : s.count < 5 ? 'рецепта' : 'рецептов'} от российского завода КРОКЕТ, фасовки ${s.weights}. Цены от ${s.from} ₽. Бесплатная доставка до пунктов выдачи 5Post в Санкт-Петербурге.` })
}
export const minAll = minOf(products)
export const productPath = (p) => `${kinds[p.kind].path}${p.slug}/`
export const minPrice = (p) => Math.min(...p.weights.map((w) => w.price))

// Популярные запросы в подсказках поиска
export const searchHints = ['стерилизованных', 'котят', 'щенков', 'мелких пород', 'Urinary', 'индейка', 'ягнёнок', 'утка', 'белая рыба', 'говядина']
  .filter((h) => products.some((p) => `${p.name} ${p.short} ${p.taste} ${p.ageLabel}`.toLowerCase().includes(h.toLowerCase().slice(0, Math.max(4, h.length - 2))))) // подсказка без товаров не нужна

export const benefits = [
  { icon: 'Drumstick', title: 'До 46% мясных ингредиентов', text: 'В рецептах для кошек — от 40 до 46%, в Urinary — 23% мяса птицы' },
  { icon: 'HeartPulse', title: 'Функциональные добавки', text: 'Хондропротекторы, пребиотик МОС, таурин, L-карнитин, масло лосося' },
  { icon: 'Scale', title: 'Под возраст и особенности', text: (() => { const t = andJoin(['cat', 'dog'].flatMap((k) => sectionsOf(k).map(([s]) => SECTIONS[s].dat)).filter((d) => !/взрослым/.test(d))); return t ? t[0].toUpperCase() + t.slice(1) : 'Для кошек и собак разного возраста' })() },
]

const packs = [...new Set(products.map((p) => p.weights.length))].sort((a, b) => a - b)
export const stats = [
  [String(products.length), recipes(products.length).replace(/^\d+ /, '')],
  ['до 46%', 'мясных ингредиентов'],
  packs.length === 1 ? [String(packs[0]), `${packs[0] === 1 ? 'фасовка' : packs[0] < 5 ? 'фасовки' : 'фасовок'} у каждого рецепта`] : [`${packs[0]}–${packs[packs.length - 1]}`, 'фасовки у рецепта'],
  [`${count('cat')} + ${count('dog')}`, 'рецептов для кошек и для собак'],
]

// Что известно о линейке (crocat.ru/brands/wonderfur)
export const checks = [
  { n: '01', title: 'Суперпремиум', text: 'Wonderfur — флагманский бренд российского завода КРОКЕТ' },
  { n: '02', title: 'Мясо на первом месте', text: 'Сушёное и измельчённое мясо — первый ингредиент почти во всех рецептах' },
  { n: '03', title: 'Ягоды и травы', text: 'Клюква, черника, шиповник, Юкка Шидигера, экстракты цикория и календулы' },
  // считаем по составам: утверждаем, только если у каждого товара есть состав и в нём правда нет пшеницы/сои
  ...(() => {
    const full = products.map((p) => p.composition?.full || '')
    if (!full.length || full.some((f) => !f)) return []
    const noWheat = full.every((f) => !/пшени/i.test(f)), noSoy = full.every((f) => !/(^|[^а-яё])со[яиюе]([^а-яё]|$)|соев/i.test(f))
    const n = `${products.length} ${products.length % 10 === 1 && products.length % 100 !== 11 ? 'рецепта' : 'рецептов'}`
    if (noWheat && noSoy) return [{ n: '04', title: 'Без пшеницы и сои', text: `Ни в одном из ${n} нет пшеницы и сои — это видно по составу каждого корма` }]
    if (noSoy) return [{ n: '04', title: 'Без сои', text: `Ни в одном из ${n} нет сои — это видно по составу каждого корма` }]
    return []
  })(),
]

const articleBlocks = (body) => String(body).split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean).map((text) => {
  if (/^###\s+/.test(text)) return { type: 'h3', text: text.replace(/^###\s+/, '') }
  if (/^##\s+/.test(text)) return { type: 'h2', text: text.replace(/^##\s+/, '') }
  if (text.split('\n').every((line) => /^-\s+/.test(line))) return { type: 'ul', items: text.split('\n').map((line) => line.replace(/^-\s+/, '')) }
  const link = text.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/)
  if (link) return { type: 'link', text: link[1], href: link[2] }
  return { type: 'p', text }
})

export const posts = generatedArticles.filter((a) => a.slug && a.title && a.body).map((a) => ({
  slug: a.slug, tag: 'питание', title: a.title, text: a.excerpt || '', image: a.image || '',
  seoTitle: a.seo_title || '', seoDescription: a.seo_description || '', publishedAt: a.published_at || null,
  related_products: Array.isArray(a.related_products) ? a.related_products : [],
  related_categories: Array.isArray(a.related_categories) ? a.related_categories : [],
  tone: 'bg-[#f2f2f2]', img: 'cat-sterile-turkey-lamb',
  rel: Array.isArray(a.related_products) ? a.related_products : [],
  body: articleBlocks(a.body),
}))

export const contactTopics = [
  { id: 'pick', label: 'Подобрать корм', text: 'Напишите возраст, вес и породу питомца. Подскажем рецепт и фасовку.', done: 'Спасибо, скоро перезвоним и поможем выбрать корм.' },
  { id: 'order', label: 'Проблема с заказом', text: 'Что-то пошло не так с заказом или доставкой? Напишите номер заказа — разберёмся.', done: 'Разберёмся и ответим на вопросы по заказу.' },
  { id: 'review', label: 'Оставить отзыв', text: 'Напишите, подошёл ли корм вашему питомцу.', done: 'Спасибо за отзыв.' },
  { id: 'sales', label: 'Оптовым покупателям', text: 'Поставки в зоомагазины и ветклиники Санкт-Петербурга.', done: 'Спасибо, свяжемся и обсудим условия поставки.' },
]

export const faq = [
  { q: 'Чем корм для кошек отличается от корма для собак?', a: 'Кошкам нужно больше животного белка и обязательно таурин — сами они его почти не вырабатывают. Поэтому в кошачьих рецептах Wonderfur белка 34–35%, а в собачьих — 26–28%. Кормить кошку собачьим кормом (и наоборот) не стоит.' },

  { q: 'Как перевести питомца на новый корм?', a: 'Постепенно, за 7–10 дней. Начните с четверти нового корма в миске и каждые два-три дня увеличивайте долю, пока старый не уйдёт совсем.' },
  { q: 'Сколько корма давать в день?', a: 'Таблица дозировки есть на каждой упаковке. Ориентируйтесь на вес питомца и следите за фигурой: если набирает — уменьшите порцию на 10%.' },
  { q: 'Как хранить открытую упаковку?', a: 'Плотно закройте пакет и держите его в сухом прохладном месте, не на солнце. Срок годности указан на упаковке.' },
  { q: 'Как вы доставляете?', a: 'До пунктов выдачи 5Post в Санкт-Петербурге — это постаматы и кассы в магазинах «Пятёрочка» и «Перекрёсток». Когда заказ придёт, вы получите код для получения в смс. Заказ хранится 7 дней, срок можно один раз продлить ещё на 2 дня.' },
  { q: 'Сколько стоит доставка?', a: 'Доставка бесплатная — при любой сумме заказа.' },
  { q: 'Кто производит корма Wonderfur?', a: 'Завод сухих кормов КРОКЕТ (ООО «КРОКЕТ») в Новосибирске. Wonderfur — его флагманский бренд суперпремиум-класса.' },
]

// Текстовые страницы (у каждой свой адрес)
export const pages = {
  delivery: { path: 'dostavka-i-oplata/', title: 'Доставка и оплата кормов в Санкт-Петербурге', h1: 'Доставка и оплата',
    desc: 'Бесплатная доставка кормов Wonderfur до пунктов выдачи 5Post в Санкт-Петербурге: постаматы и кассы «Пятёрочки» и «Перекрёстка».',
    body: [
      ['Куда доставляем', 'В пункты выдачи 5Post в Санкт-Петербурге: постаматы и кассы в магазинах «Пятёрочка» и «Перекрёсток». Пункт выбираете при оформлении заказа.'],
      ['Стоимость', 'Бесплатно — при любой сумме заказа.'],
      ['Как получить', 'Когда заказ придёт в пункт выдачи, вам придёт смс с кодом. Назовите код на кассе или введите его на экране постамата.'],
      ['Сколько хранится заказ', '7 дней с момента поступления в пункт выдачи. Срок можно один раз продлить ещё на 2 дня в личном кабинете или приложении 5Post.'],
      ['Оплата', 'Картой или по СБП при оформлении заказа на сайте. Чек приходит на почту или в смс.'],
    ] },
  returns: { path: 'vozvrat-i-obmen/', title: 'Возврат и обмен корма', h1: 'Возврат и обмен',
    desc: 'Как вернуть или обменять корм Wonderfur: сроки и условия по закону о защите прав потребителей.',
    body: [
      ['Если корм не подошёл', 'При покупке онлайн товар надлежащего качества можно вернуть в течение 7 дней после получения, если сохранены товарный вид и упаковка (п. 4 ст. 26.1 Закона о защите прав потребителей).'],
      ['Если с кормом что-то не так', 'Повреждённая упаковка, истёкший срок или брак — заменим товар или вернём деньги.'],
      ['Как оформить', 'Напишите нам в Telegram или Max, приложите фото упаковки и номер заказа — подскажем, как вернуть корм.'],
    ] },
  about: { path: 'o-brende/', title: 'О бренде и производителе кормов Wonderfur', h1: 'О бренде Wonderfur',
    desc: `Wonderfur — сухие корма суперпремиум-класса российского завода КРОКЕТ: ${recipes(products.length)} для кошек и собак, до 46% мясных ингредиентов.`,
    body: [
      ['Производитель', 'Корма Wonderfur выпускает завод сухих экструдированных кормов КРОКЕТ (ООО «КРОКЕТ»), г. Новосибирск, ул. Большая, 308/7.'],
      ['Линейка', `${recipes(products.length)}: для кошек — ${lineup('cat') || 'пока нет'}; для собак — ${lineup('dog') || 'пока нет'}. Фасовки ${weightsText(products)}.`],
      ['Состав', 'Мясные ингредиенты — до 46%. В рецептах — хондропротекторы, пребиотик МОС, таурин, L-карнитин, масло лосося, ягоды и травяные экстракты; в части рецептов — пробиотик Муцинол.'],
      ['Товарный знак', 'Wonderfur — зарегистрированный товарный знак № 942837.'],
      ['Наш магазин', 'ЗооПолка продаёт корма Wonderfur в Санкт-Петербурге через интернет — с бесплатной доставкой до пунктов выдачи 5Post.'],
    ] },
  contacts: { path: 'kontakty/', title: 'Контакты интернет-магазина ЗооПолка в Санкт-Петербурге', h1: 'Контакты',
    desc: 'Телефон, Telegram и Max интернет-магазина ЗооПолка. Ответим на вопросы о кормах Wonderfur, заказе и доставке.' },
  faq: { path: 'voprosy/', title: 'Частые вопросы о кормах Wonderfur', h1: 'Частые вопросы',
    desc: 'Ответы на частые вопросы: что значат буквы на упаковках, как перевести питомца на новый корм, сколько давать в день, как доставляем.' },
  blog: { path: 'blog/', title: 'Блог о питании кошек и собак', h1: 'Блог о питании',
    desc: 'Статьи о питании кошек и собак: как выбрать корм, рассчитать порцию, кормить после стерилизации, МКБ у кошек.' },
  privacy: { path: 'politika-konfidencialnosti/', title: 'Политика обработки персональных данных', h1: 'Политика обработки персональных данных',
    desc: 'Политика интернет-магазина ЗооПолка в отношении обработки персональных данных (152-ФЗ).',
    body: [
      ['Кто обрабатывает данные', `Оператор — ${seller.name}, ОГРНИП ${seller.ogrn}, ИНН ${seller.inn}, ${seller.address}.`],
      ['Какие данные', 'Имя, номер телефона, выбранный пункт выдачи, текст обращения — только то, что вы сами указали в формах на сайте.'],
      ['Зачем', 'Чтобы принять и доставить заказ, ответить на обращение, связаться по вопросам заказа.'],
      ['Файлы cookie', 'Сайт использует cookie и хранилище браузера, чтобы работали корзина, избранное и вход в кабинет. Сервисы аналитики подключаются только с вашего согласия в баннере cookie.'],
      ['Где хранятся', 'Персональные данные записываются и хранятся в базах данных на территории Российской Федерации (ч. 5 ст. 18 152-ФЗ).'],
      ['Сколько хранятся', 'До достижения целей обработки или до отзыва согласия.'],
      ['Ваши права', `Вы можете узнать, какие данные о вас хранятся, уточнить или удалить их и отозвать согласие — напишите на ${contacts.email}.`],
    ] },
  terms: { path: 'polzovatelskoe-soglashenie/', title: 'Пользовательское соглашение', h1: 'Пользовательское соглашение',
    desc: 'Условия использования сайта интернет-магазина ЗооПолка.', body: [] },
  consent: { path: 'soglasie-na-obrabotku-personalnyh-dannyh/', title: 'Согласие на обработку персональных данных', h1: 'Согласие на обработку персональных данных',
    desc: 'Текст согласия на обработку персональных данных при оформлении заказа и заявок на сайте ЗооПолка.',
    body: [
      ['Согласие', `Отмечая галочку в форме, я даю ${seller.name} (ОГРНИП ${seller.ogrn}, ИНН ${seller.inn}) согласие на обработку моих персональных данных: имени, номера телефона, выбранного пункта выдачи и текста обращения.`],
      ['Цель', 'Оформление и доставка заказа, ответ на обращение.'],
      ['Действия с данными', 'Сбор, запись, систематизация, хранение, уточнение, использование, удаление — с использованием средств автоматизации и без них.'],
      ['Срок и отзыв', `Согласие действует до достижения цели обработки. Отозвать его можно в любой момент, написав на ${contacts.email}.`],
    ] },
}
