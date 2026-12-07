import type { Locale } from '@/i18n/routing';

export const nearbyUi = {
  uk: {
    directory: 'Пам’ятки Харкова', intro: 'Окремі путівники парками, музеями, площами й архітектурою Харкова.',
    about: 'Про місце', info: 'Основні відомості', address: 'Адреса або орієнтир', operator: 'Управління та відвідування',
    hours: 'Години роботи', tickets: 'Вхід і квитки', transit: 'Як дістатися', map: 'Відкрити на Google Maps',
    reviews: 'Відгуки відвідувачів', readReviews: 'Переглянути оцінки та відгуки в Google Maps',
    route: 'Маршрут огляду', photos: 'Що фотографувати', faq: 'Поширені запитання', sources: 'Джерела',
    related: 'Поруч та за темою', safety: 'Перед виходом перевірте офіційні повідомлення щодо безпеки й доступу.',
    advisory: 'Повідомлення Харківської ОВА', accessQuestion: 'Як перевірити доступ на день відвідування?',
    mapQuestion: 'Який орієнтир ввести в навігатор?', feeQuestion: 'Де дізнатися про умови входу?',
    start: 'Почніть від позначки на карті:', photoSource: 'Джерело фото', website: 'Сайт установи',
  },
  en: {
    directory: 'Places to visit in Kharkiv', intro: 'Individual guides to Kharkiv’s parks, museums, squares and architecture.',
    about: 'About the site', info: 'Visitor information', address: 'Address or landmark', operator: 'Management and visitor information',
    hours: 'Opening hours', tickets: 'Admission and tickets', transit: 'Getting there', map: 'Open in Google Maps',
    reviews: 'Visitor reviews', readReviews: 'See ratings and recent reviews on Google Maps',
    route: 'What to look for', photos: 'Photo viewpoint', faq: 'Frequently asked questions', sources: 'Sources',
    related: 'Nearby and related places', safety: 'Check official announcements about safety and access before going out.',
    advisory: 'Kharkiv regional administration updates', accessQuestion: 'How can I check access for the day?',
    mapQuestion: 'What should I enter in my map app?', feeQuestion: 'Where can I check admission rules?',
    start: 'Start with the location shown on the map:', photoSource: 'Photo source', website: 'Venue website',
  },
  zh: {
    directory: '哈尔科夫周边景点', intro: '按独立地点查找哈尔科夫的公园、博物馆、广场和历史建筑。',
    about: '关于景点', info: '基础信息', address: '地址或地标', operator: '管理及参观信息',
    hours: '开放时间', tickets: '门票与入场', transit: '交通方式', map: '在 Google 地图中打开',
    reviews: '游客评价', readReviews: '在 Google 地图查看评分和近期评价',
    route: '游览路线', photos: '拍照机位', faq: '常见问题', sources: '资料来源',
    related: '周边与同类景点', safety: '出发前查看官方发布的安全与通行公告。',
    advisory: '哈尔科夫州政府公告', accessQuestion: '如何查询当天能否参观？',
    mapQuestion: '导航时应输入哪个地标？', feeQuestion: '在哪里查询入场规定？',
    start: '先在地图上找到这个位置：', photoSource: '照片来源', website: '场馆网站',
  },
  ru: {
    directory: 'Достопримечательности Харькова', intro: 'Отдельные путеводители по паркам, музеям, площадям и архитектуре Харькова.',
    about: 'О месте', info: 'Основная информация', address: 'Адрес или ориентир', operator: 'Управление и посещение',
    hours: 'Время работы', tickets: 'Вход и билеты', transit: 'Как добраться', map: 'Открыть в Google Maps',
    reviews: 'Отзывы посетителей', readReviews: 'Посмотреть оценки и свежие отзывы в Google Maps',
    route: 'Маршрут осмотра', photos: 'Точка для фото', faq: 'Частые вопросы', sources: 'Источники',
    related: 'Места поблизости и по теме', safety: 'Перед выходом проверьте официальные сообщения о безопасности и доступе.',
    advisory: 'Сообщения Харьковской ОВА', accessQuestion: 'Как проверить доступ на день посещения?',
    mapQuestion: 'Какой ориентир ввести в навигатор?', feeQuestion: 'Где узнать правила входа?',
    start: 'Начните с точки, обозначенной на карте:', photoSource: 'Источник фото', website: 'Сайт учреждения',
  },
} satisfies Record<Locale, Record<string, string>>;

type CategoryText = {
  name: string; access: string; ticket: string; transit: string; route: string; photo: string;
};
export const categories = {
  park: {
    uk: ['Парк або сад','Перевірте стан входів і доріжок за місцевими повідомленнями.','Окремі атракціони й екскурсії можуть мати власні умови.','Шукайте вхід до парку з боку адреси, зазначеної вище.','Почніть з основної доріжки й поверніться до обраного входу.','Знімайте з доріжки, залишивши в кадрі орієнтир і зелені насадження.'],
    en: ['Park or garden','Check local notices for access to entrances and paths.','Rides and guided visits may have their own admission rules.','Use an entrance on the side of the park shown in the address above.','Start on the main path and return to your chosen entrance.','Frame the landmark with the surrounding greenery from a path.'],
    zh: ['公园或花园','出发前看当地公告，确认入口和步道的开放状态。','游乐设施和导览活动可能有各自的入场规则。','从上方地址所示的一侧寻找公园入口。','沿主要步道开始，最后回到选定的入口。','站在步道上，把地标和周围绿植一同纳入画面。'],
    ru: ['Парк или сад','Проверьте местные сообщения о доступе к входам и дорожкам.','У аттракционов и экскурсий могут быть отдельные правила.','Ищите вход со стороны адреса, указанного выше.','Начните с главной дорожки и вернитесь к выбранному входу.','Снимайте с дорожки, включив в кадр ориентир и деревья.'],
  },
  square: {
    uk: ['Площа або міський простір','Доступ до громадського простору залежить від місцевих обмежень.','Умови входу до сусідніх установ перевіряйте окремо.','Підходьте тротуаром і користуйтеся позначеними переходами.','Огляньте простір з одного краю, потім порівняйте вид з другого.','Для загального плану використайте край площі, не виходячи на проїжджу частину.'],
    en: ['Square or civic space','Access to the public space follows local restrictions.','Check admission separately for neighbouring venues.','Approach on the pavement and use marked pedestrian crossings.','Take in the space from one edge, then compare the view from the other.','Use an edge of the square for a wide photograph and stay off the roadway.'],
    zh: ['城市广场或公共空间','公共区域的通行以当地管制为准。','周边场馆的入场规定需分别查询。','沿人行道接近广场，过街时走有标记的人行横道。','先从广场一侧看整体，再到另一侧比较视角。','在广场边缘拍全景，避开机动车道。'],
    ru: ['Площадь или городское пространство','Доступ к общественному пространству зависит от местных ограничений.','Правила входа в соседние учреждения проверяйте отдельно.','Подходите по тротуару и пользуйтесь обозначенными переходами.','Осмотрите пространство с одного края, затем сравните вид с другого.','Снимайте общий план с края площади, оставаясь вне проезжей части.'],
  },
  worship: {
    uk: ['Діючий релігійний об’єкт','Час доступу уточнюйте за оголошеннями громади, зважаючи на богослужіння.','Умови відвідування, екскурсій та зйомки визначає громада.','Для підходу знайдіть вхід з вулиці, зазначеної в адресі.','Спершу огляньте фасад з вулиці. Якщо громада приймає відвідувачів, дотримуйтеся її правил.','Під час служб знімайте лише там, де це дозволено.'],
    en: ['Place of worship','Check congregation notices for access and service times.','The congregation sets the rules for visiting, tours and photography.','Use the street in the address to locate the entrance.','Start with the façade from the street. Follow congregation rules if visitors are being admitted.','During services, take photographs only where permitted.'],
    zh: ['宗教场所','查看宗教团体的公告，确认开放和礼拜安排。','参观、导览和拍摄按宗教团体的规定执行。','根据地址找到临街入口。','先在街道上看外立面。开放接待时，按宗教团体的指引进入。','礼拜期间只在允许的位置拍摄。'],
    ru: ['Религиозный объект','Сверьте время доступа и служб с объявлениями общины.','Правила посещения, экскурсий и съёмки устанавливает община.','Найдите вход со стороны улицы, указанной в адресе.','Начните с осмотра фасада с улицы. Если община принимает посетителей, соблюдайте её правила.','Во время служб снимайте только там, где разрешено.'],
  },
  museum: {
    uk: ['Музей або відвідувацька установа','Звірте години прийому й доступні експозиції з повідомленнями установи.','Установа публікує умови входу, ціни й порядок запису на екскурсії.','Знайдіть відвідувацький вхід, орієнтуючись на адресу й вивіску.','Почніть з інформації про доступні експозиції й оберіть одну тематичну частину.','Зовні знімайте фасад. Правила зйомки в залах уточніть на вході.'],
    en: ['Museum or visitor attraction','Check venue notices for visitor hours and accessible exhibits.','The venue publishes admission, prices and tour booking information.','Use the address and signage to locate the visitor entrance.','Start with the list of exhibits and choose one section to focus on.','Photograph the exterior from the entrance area. Check the rules before shooting indoors.'],
    zh: ['博物馆或参观场馆','按场馆公告核对开放时间和可参观的展区。','入场方式、票价和导览预约由场馆发布。','按地址和现场标识找到游客入口。','先了解开放的展区，选一个主题重点参观。','可从入口一带拍摄外观，进入展厅前先问清拍照规定。'],
    ru: ['Музей или посетительский объект','Сверьте часы приёма и доступные экспозиции с объявлениями учреждения.','Условия входа, цены и запись на экскурсии публикует учреждение.','Найдите вход для посетителей по адресу и вывеске.','Начните со списка доступных экспозиций и выберите одну тематическую часть.','Снаружи снимайте фасад. Правила съёмки в залах уточните у входа.'],
  },
  venue: {
    uk: ['Культурний або подієвий майданчик','Час входу залежить від конкретної події. Звірте його з афішею.','Шукайте ціну й умови квитка в оголошенні організатора події.','Порівняйте адресу в афіші з адресою будівлі, перш ніж прокладати маршрут.','Огляньте фасад, після чого знайдіть вхід, зазначений на квитку.','Знімайте фасад з тротуару, залишаючи вільним прохід до входу.'],
    en: ['Cultural or event venue','Entry times depend on the event. Check the event listing.','Check the organiser’s listing for prices and ticket terms.','Compare the address on the event listing with the building address before navigating.','Look at the façade, then use the entrance named on your ticket.','Photograph the façade from the pavement and keep the entrance clear.'],
    zh: ['文化或活动场馆','入场时间随活动安排变化，请查看当场公告。','票价和入场条件以活动主办方发布的信息为准。','规划路线前，核对活动公告所列地址与建筑地址是否一致。','先看建筑外观，再按票面指示找到指定入口。','在人行道上拍外立面，给入口留出通行空间。'],
    ru: ['Культурная или событийная площадка','Время входа зависит от события. Сверьтесь с афишей.','Цены и условия билета ищите в объявлении организатора.','Перед поездкой сравните адрес в афише с адресом здания.','Осмотрите фасад, затем найдите вход, указанный в билете.','Снимайте фасад с тротуара, оставляя проход к входу свободным.'],
  },
  monument: {
    uk: ['Архітектурна пам’ятка','Для огляду фасаду користуйтеся громадським тротуаром. Доступ усередину визначає установа.','Для внутрішніх приміщень діють правила установи.','Прокладіть маршрут до вулиці й номера будинку, зазначених у картці.','Порівняйте вигляд будівлі прямо з фасаду та під кутом від рогу кварталу.','Знімайте з тротуару навпроти, якщо там є безпечний пішохідний доступ.'],
    en: ['Architectural landmark','View the façade from a public pavement. The institution sets any indoor access.','The institution sets admission rules for indoor areas.','Navigate to the street and building number shown above.','Compare a straight-on view with an angled view from the corner of the block.','Use a public pavement opposite the façade where pedestrian access allows.'],
    zh: ['建筑地标','从公共人行道看外观，室内参观由使用该建筑的机构安排。','室内区域以相关机构的入场规则为准。','导航至卡片所列街道和门牌。','先正面看立面，再从街角斜看，比较体量和细节。','在对面有安全人行空间的位置拍摄外立面。'],
    ru: ['Архитектурная достопримечательность','Осматривайте фасад с общественного тротуара. Доступ внутрь определяет учреждение.','Для внутренних помещений действуют правила учреждения.','Проложите маршрут до улицы и номера дома из карточки.','Сравните прямой вид на фасад с видом под углом от угла квартала.','Снимайте с тротуара напротив, если там есть безопасный проход.'],
  },
  memorial: {
    uk: ['Меморіал','Звірте доступ до меморіалу з офіційними місцевими повідомленнями.','Умови організованого відвідування уточнюйте в адміністрації.','Користуйтеся позначкою меморіалу, а не маршрутом до однойменної балки.','Оглядайте лише відкриту для відвідувачів частину меморіалу.','Знімайте стримано й не заважайте людям, які прийшли вшанувати пам’ять.'],
    en: ['Memorial','Check official local notices for access to the memorial.','Ask the administration about organised visits.','Use the memorial pin and select the visitor approach shown on the map.','Stay in the part of the memorial open to visitors.','Photograph discreetly and give people paying their respects space.'],
    zh: ['纪念场所','先查看当地官方发布的纪念地通行信息。','团体或导览参观请向管理处查询。','使用纪念地的地图标记，按地图所示的游客入口规划路线。','只在向访客开放的范围内参观。','拍摄时保持低调，给前来悼念的人留出空间。'],
    ru: ['Мемориал','Сверьтесь с местными официальными сообщениями о доступе.','Условия организованного посещения уточняйте у администрации.','Используйте метку мемориала и подход для посетителей на карте.','Оставайтесь в открытой для посетителей части мемориала.','Снимайте сдержанно, оставляя пространство тем, кто пришёл почтить память.'],
  },
} as const;

export function categoryText(category: keyof typeof categories, locale: Locale): CategoryText {
  const [name, access, ticket, transit, route, photo] = categories[category][locale];
  return { name, access, ticket, transit, route, photo };
}
