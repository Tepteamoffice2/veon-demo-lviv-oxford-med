// Facts only from veon/client.json and audit/screens/lighthouse (home-desktop-s05, s06). Nothing invented.
import chornovolaImg from "../assets/center-chornovola.png";
import zubrivskaImg from "../assets/center-zubrivska.png";
import rappaportaImg from "../assets/center-rappaporta.png";
import tsepinImg from "../assets/doctor-tsepin.png";
import filiusImg from "../assets/doctor-filius.png";
import klympushImg from "../assets/doctor-klympush.png";
import abashynaImg from "../assets/doctor-abashyna.png";

export const PHONE_MAIN = { href: "tel:+380322450000", label: "(032) 245-00-00", short: "032 245-00-00" };
export const PHONE_MOBILE = { href: "tel:+380502450000", label: "(050) 245-00-00", short: "050 245-00-00" };
export const PHONE_EMERGENCY = { href: "tel:+380670001103", label: "067 000 11 03" };
export const VIBER = "viber://chat?number=%2B380682450000";
export const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/oxford_medical_lviv/", icon: "instagram" },
  { name: "Facebook", href: "https://www.facebook.com/oxfordmedikallviv/", icon: "facebook" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCRVZ9rQ2db8O9AJqcFMDU5A", icon: "youtube" },
] as const;

export const FUTURE = "Розділ у розробці";
export const FUTURE_BOOKING = "Онлайн-запис з'явиться у повній версії сайту";

/** Hours as [open, close] in whole hours; index: 0 weekdays (ПН–ПТ), 1 Saturday, 2 Sunday. Source: home-desktop-s06. */
export type Hours = [[number, number], [number, number], [number, number]];

export interface Center {
  id: string;
  short: string;
  street: string;
  district?: string;
  hours: Hours;
  mapQuery: string;
  photo: ImageMetadata;
  photoAlt: string;
  siteRating: string;
}

const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const CENTERS: (Center & { mapHref: string })[] = [
  {
    id: "chornovola", short: "Чорновола, 45А/9", street: "пр. В. Чорновола, 45А/9", district: "Шевченківський район",
    hours: [[8, 20], [9, 19], [11, 16]], mapQuery: "Львів, проспект В. Чорновола, 45А",
    photo: chornovolaImg, photoAlt: "Фасад медичного центру Оксфорд Медікал на проспекті Чорновола", siteRating: "4.73",
  },
  {
    id: "zubrivska", short: "Зубрівська, 21", street: "вул. Зубрівська, 21", district: "Сихівський район",
    hours: [[8, 20], [9, 19], [11, 16]], mapQuery: "Львів, вулиця Зубрівська, 21",
    photo: zubrivskaImg, photoAlt: "Вхід до медичного центру Оксфорд Медікал на вулиці Зубрівській", siteRating: "4.89",
  },
  {
    id: "rappaporta", short: "Раппапорта, 6", street: "вул. Раппапорта, 6",
    hours: [[8, 20], [9, 19], [9, 17]], mapQuery: "Львів, вулиця Раппапорта, 6",
    photo: rappaportaImg, photoAlt: "Будівля медичного центру Оксфорд Медікал на вулиці Раппапорта", siteRating: "4.98",
  },
].map((c) => ({ ...c, mapHref: map(c.mapQuery) }));

export const fmt = (h: number) => `${h}:00`;
export const hoursAttr = (h: Hours) => h.map(([a, b]) => `${a}-${b}`).join("|");
export const scheduleRows = (h: Hours) => [
  { day: "ПН–ПТ", time: `${fmt(h[0][0])}–${fmt(h[0][1])}` },
  { day: "СБ", time: `${fmt(h[1][0])}–${fmt(h[1][1])}` },
  { day: "НД", time: `${fmt(h[2][0])}–${fmt(h[2][1])}` },
];

export const DIRECTIONS = [
  "Гастроентерологія", "Гінекологія", "Денний стаціонар", "Дерматологія", "Естетична медицина і косметологія",
  "Кардіологія", "Лабораторна діагностика", "Мамологія", "Масаж", "Неврологія", "Отоларингологія",
  "Офтальмологія", "Педіатрія", "Проктологія", "Сімейна медицина", "Терапія", "Урологія", "Флебологія", "Хірургія",
];

export const DOCTORS = [
  { name: "Цепінь Андрій Володимирович", role: "Лікар-уролог, вищої категорії, Член асоціації урологів України.", rating: "4.96", votes: 110, years: "15 років досвіду", online: true, photo: tsepinImg },
  { name: "Філюс Володимир Володимирович", role: "Лікар проктолог, Член асоціації проктології України", rating: "4.93", votes: 107, years: "15 років досвіду", online: false, photo: filiusImg },
  { name: "Климпуш Діана Львівна", role: "Лікар гінеколог, завідувач відділення", rating: "5", votes: 887, years: "43 роки досвіду", online: false, photo: klympushImg },
  { name: "Абашина Наталія Миколаївна", role: "Лікар-офтальмолог, вища категорія, кандидат медичних наук, доцент", rating: "5", votes: 26, years: "48 років досвіду", online: false, photo: abashynaImg },
];

export const REVIEWS = [
  { name: "Соломія", date: "06.12.2026", iso: "2026-12-06", stars: 5, text: "Хочу подякувати Данилович Антону за якісну консультацію і лікування. Мала запалення гайморитової пазухи. Завдяки лікарю обійшлась лікуванням вдома і не затягнула в хронічний стан, чому не можу нарадуватись. Оглянув дуже уважно і все пояснив як маленькій. Точно рекомендуватиму його при потребі." },
  { name: "Марія", date: "10.12.2026", iso: "2026-12-10", stars: 2, text: "Обурення до клініки,ціни не з дешевих,а я ще сама маю випрошувати аналізи,які мали прийти за день самостійно. Ні тактовності в комунікації,щей ігнор. Рівень вище державних клінік." },
];
