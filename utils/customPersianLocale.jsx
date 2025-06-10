// utils/customPersianFa.js

import persian_fa from "react-date-object/locales/persian_fa";

const customPersianFa = {
  ...persian_fa,
  weekDays: [
    { name: "شنبه", short: "ش", isWeekend: false },
    { name: "یک‌شنبه", short: "ی", isWeekend: false },
    { name: "دوشنبه", short: "د", isWeekend: false },
    { name: "سه‌شنبه", short: "س", isWeekend: false },
    { name: "چهار‌شنبه", short: "چ", isWeekend: false },
    { name: "پنج‌شنبه", short: "پ", isWeekend: false },
    { name: "جمعه", short: "ج", isWeekend: true },
  ],
};
export default customPersianFa;
