import practical from "./visitor-practical.json";
import type { Locale } from '@/i18n/routing';
import type { AttractionKind } from '@/lib/nearby';

export const visitorLabels = {
  zh: { explore: '探索', highlights: '景区特色', kind: '景点类型', locality: '所在地区', duration: '建议停留', management: '管理与参观安排', discover: '发现魅力', history: '历史与文化', focus: '现场观察重点', notices: '游览须知', transport: '交通指南', ratings: '查看 Google 地图评分', schedule: '查看场馆最新安排', tickets: '查看售票说明', next: '顺路游览', booking: '现场参观前需要做什么准备？', district: '哈尔科夫', lisne: '哈尔科夫州利斯内村', name: '当地名称' },
  en: { explore: 'Explore', highlights: 'Highlights', kind: 'Type of attraction', locality: 'Area', duration: 'Suggested time', management: 'Management and access', discover: 'What makes it worth a closer look', history: 'History and culture', focus: 'What to look for on site', notices: 'Visitor notes', transport: 'Address and directions', ratings: 'See Google Maps ratings', schedule: 'See the latest venue notices', tickets: 'See ticket information', next: 'Continue nearby', booking: 'How should I prepare for a visit?', district: 'Kharkiv', lisne: 'Lisne, Kharkiv Oblast', name: 'Local name' },
  uk: { explore: 'Знайомство з місцем', highlights: 'Особливості місця', kind: 'Тип пам’ятки', locality: 'Місцевість', duration: 'Рекомендований час', management: 'Управління й доступ', discover: 'Що варто роздивитися', history: 'Історія і культура', focus: 'На що звернути увагу', notices: 'Важливо для відвідувачів', transport: 'Адреса й маршрут', ratings: 'Оцінки в Google Maps', schedule: 'Актуальні повідомлення закладу', tickets: 'Умови продажу квитків', next: 'Продовжіть прогулянку поруч', booking: 'Як підготуватися до відвідування?', district: 'Харків', lisne: 'Лісне, Харківська область', name: 'Місцева назва' },
  ru: { explore: 'Знакомство с местом', highlights: 'Особенности места', kind: 'Тип достопримечательности', locality: 'Местность', duration: 'Рекомендуемое время', management: 'Управление и доступ', discover: 'Что стоит рассмотреть', history: 'История и культура', focus: 'На что обратить внимание', notices: 'Важно для посетителей', transport: 'Адрес и маршрут', ratings: 'Оценки в Google Maps', schedule: 'Актуальные объявления учреждения', tickets: 'Условия продажи билетов', next: 'Продолжите прогулку поблизости', booking: 'Как подготовиться к посещению?', district: 'Харьков', lisne: 'Лесное, Харьковская область', name: 'Местное название' },
} satisfies Record<Locale, Record<string, string>>;

type Planning = { duration: string; tip: string; notice: string };
const planning: Record<AttractionKind, Record<Locale, Planning>> = {
  park: {
    zh: { duration: '30–60 分钟，按开放步道和所选入口调整', tip: '先选好返程出口。带孩子或推车时，优先走有铺装、便于原路返回的步道。', notice: '走对公众开放的步道，绕开封闭林段和隔离带。遇到临时封闭，沿原路返回。' },
    en: { duration: '30–60 minutes, depending on access and your chosen entrance', tip: 'Choose your exit first. With children or a stroller, start on a surfaced path that is easy to retrace.', notice: 'Stay on paths open to the public and keep clear of barriers and closed woodland.' },
    uk: { duration: '30–60 хвилин, залежно від доступу й обраного входу', tip: 'Заздалегідь виберіть вихід. З дітьми або візочком почніть із доріжки з покриттям, якою зручно повернутися.', notice: 'Тримайтеся відкритих доріжок і оминайте огорожі та закриті лісові ділянки.' },
    ru: { duration: '30–60 минут в зависимости от доступа и выбранного входа', tip: 'Заранее выберите выход. С детьми или коляской начните с дорожки с покрытием, по которой удобно вернуться.', notice: 'Держитесь открытых дорожек, обходите ограждения и закрытые лесные участки.' },
  },
  square: {
    zh: { duration: '15–25 分钟，可加上相邻街区散步', tip: '先找能看全广场的公共人行区，再走到一侧观察建筑细节。', notice: '拍照和过街时留在人行空间，绕开活动围栏和临时管制区域。' },
    en: { duration: '15–25 minutes, plus any walk through adjoining streets', tip: 'Start with a wide view from a public footway, then move to one edge to look at the buildings.', notice: 'Stay in pedestrian areas for photographs and use marked crossings or event detours.' },
    uk: { duration: '15–25 хвилин і додатковий час на сусідні вулиці', tip: 'Почніть із загального виду з тротуару, потім підійдіть до краю площі, щоб роздивитися будинки.', notice: 'Для фото залишайтеся в пішохідній зоні, переходьте вулиці на переходах і оминайте огорожі.' },
    ru: { duration: '15–25 минут плюс прогулка по соседним улицам', tip: 'Начните с общего вида с тротуара, затем подойдите к краю площади, чтобы рассмотреть здания.', notice: 'Снимайте в пешеходной зоне, пользуйтесь переходами и обходите ограждения.' },
  },
  worship: {
    zh: { duration: '15–30 分钟看外观；室内按接待安排', tip: '把外观放在行程第一站。若场所接待游客，进入前先询问参观区域和拍照规定。', notice: '礼拜进行时保持安静，给信众留出通行空间。' },
    en: { duration: '15–30 minutes for the exterior; allow extra time for any permitted interior visit', tip: 'Plan the exterior first. When visitors are admitted, ask which areas are open and where you can photograph.', notice: 'During services, speak quietly and keep access clear for worshippers.' },
    uk: { duration: '15–30 хвилин на зовнішній огляд; інтер’єр за правилами громади', tip: 'Спершу огляньте фасад. Якщо громада приймає гостей, запитайте про відкриті зони та правила зйомки.', notice: 'Під час служби дотримуйтеся тиші та залишайте вільний прохід для вірян.' },
    ru: { duration: '15–30 минут на внешний осмотр; интерьер по правилам общины', tip: 'Начните с фасада. Если община принимает посетителей, уточните открытые зоны и правила съёмки.', notice: 'Во время службы соблюдайте тишину и оставляйте свободный проход для прихожан.' },
  },
  museum: {
    zh: { duration: '45–90 分钟，按开放展厅调整', tip: '先确定当天开放的展厅，从一个主题开始看，并为临展或讲解预留时间。', notice: '室内拍照、寄存和团队入场按场馆当天公告执行。' },
    en: { duration: '45–90 minutes, according to the open galleries', tip: 'Check which rooms are open and start with one theme. Allow extra time for temporary exhibitions or guided visits.', notice: 'Follow venue notices on photography, bags and group admission.' },
    uk: { duration: '45–90 хвилин, залежно від відкритих залів', tip: 'Дізнайтеся, які зали відкриті, та почніть з однієї теми. Залиште додатковий час на виставку чи екскурсію.', notice: 'Правила зйомки, зберігання речей і входу груп визначає заклад.' },
    ru: { duration: '45–90 минут в зависимости от открытых залов', tip: 'Узнайте, какие залы открыты, и начните с одной темы. Оставьте время на выставку или экскурсию.', notice: 'Правила съёмки, хранения вещей и входа групп определяет учреждение.' },
  },
  venue: {
    zh: { duration: '外观约 15–25 分钟；演出按节目时长', tip: '先在节目单核对日期、开场时间和实际演出地址，再决定从哪个入口前往。', notice: '保存电子票和场馆地址。临时改场或取消时，以主办方当场公告为准。' },
    en: { duration: '15–25 minutes outside; use the programme duration for a performance', tip: 'Check the date, start time and actual performance address in the programme before picking an entrance.', notice: 'Keep the ticket and venue address handy. Follow the organiser’s notices for venue changes or cancellations.' },
    uk: { duration: '15–25 хвилин зовні; вистава за тривалістю програми', tip: 'Звірте дату, час початку й фактичну адресу події в афіші, перш ніж обирати вхід.', notice: 'Збережіть квиток та адресу. За перенесенням або скасуванням стежте в повідомленнях організатора.' },
    ru: { duration: '15–25 минут снаружи; продолжительность спектакля указана в афише', tip: 'Сверьте дату, время начала и фактический адрес события в афише, прежде чем выбирать вход.', notice: 'Сохраните билет и адрес. Следите за объявлениями организатора о переносах или отмене.' },
  },
  monument: {
    zh: { duration: '15–30 分钟看外观', tip: '先从公共人行区域看建筑全貌，再找一个立面细节。把室内活动按场馆公告另行安排。', notice: '办公、教学或住宅区域按实际用途管理。观察外观时避开车道和入口。' },
    en: { duration: '15–30 minutes for the exterior', tip: 'See the outline from a public footway, then pick out one façade detail. Plan any indoor visit using venue notices.', notice: 'Respect offices, teaching areas and residences. Keep clear of roadways and entrances.' },
    uk: { duration: '15–30 хвилин на зовнішній огляд', tip: 'З тротуару огляньте силует і знайдіть одну деталь фасаду. Візит усередину плануйте за оголошеннями закладу.', notice: 'Поважайте роботу установ і приватність мешканців. Не перекривайте входи й не виходьте на проїжджу частину.' },
    ru: { duration: '15–30 минут на внешний осмотр', tip: 'С тротуара осмотрите силуэт и найдите одну деталь фасада. Визит внутрь планируйте по объявлениям учреждения.', notice: 'Уважайте работу учреждений и частную жизнь жильцов. Не перекрывайте входы и не выходите на проезжую часть.' },
  },
  memorial: {
    zh: { duration: '30–45 分钟，按开放区和纪念活动安排调整', tip: '先读入口的纪念说明，再走向开放的纪念点，为阅读铭文留出时间。', notice: '保持安静，给悼念者留出空间，并遵守现场通行和拍摄指引。' },
    en: { duration: '30–45 minutes, according to access and commemorative events', tip: 'Read the introductory panel before proceeding to the open memorial areas. Allow time to read inscriptions.', notice: 'Keep noise low, give mourners space and follow on-site access and photography guidance.' },
    uk: { duration: '30–45 хвилин, залежно від доступу й пам’ятних заходів', tip: 'Прочитайте вступну інформацію біля входу, далі йдіть до відкритих частин меморіалу. Залиште час на написи.', notice: 'Дотримуйтеся тиші, давайте простір людям, які вшановують пам’ять, і зважайте на вказівки щодо зйомки.' },
    ru: { duration: '30–45 минут в зависимости от доступа и памятных мероприятий', tip: 'Прочитайте вводную информацию у входа и пройдите к открытым частям мемориала. Оставьте время на надписи.', notice: 'Соблюдайте тишину, оставляйте пространство скорбящим и следуйте указаниям по доступу и съёмке.' },
  },
};

export function visitorPlanning(kind: AttractionKind, locale: Locale) {
  return planning[kind][locale];
}

type Practical = {
  faq: Record<Locale, { question: string; answer: string }>;
  access?: { source: string; copy: Record<Locale, { hours: string; tickets: string }> };
};

export function practicalGuide(slug: string): Practical {
  return (practical as Record<string, Practical>)[slug];
}
