// components/JalaliDatePicker.js

import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { Box, InputGroup, InputLeftElement, InputRightElement } from "@chakra-ui/react";
import { FaRegCalendarAlt } from "react-icons/fa";
import { CiCalendarDate } from "react-icons/ci";
const JalaliDatePicker = ({ value, onChange }) => {

  const handleChange = (date) => {
    if (!date) return;

    // Format Jalali for UI
    const formattedJalali = date.format("YYYY/MM/DD");

    const gregorianDate = date.toDate(); // native Date object

    const day = String(gregorianDate.getDate()).padStart(2, "0");
    const month = String(gregorianDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const year = gregorianDate.getFullYear();

    const formattedGregorian = `${day}-${month}-${year}`; // 19-07-2025

    console.log("Jalali Date (UI):", formattedJalali);
    console.log("Gregorian Date (Save):", formattedGregorian);

    onChange(formattedGregorian);
  };

  return (
    <Box position="relative" zIndex='9999'>
      <InputGroup>
        <InputRightElement pointerEvents="none">
          <CiCalendarDate color="gray" fontSize={'20px'} />
        </InputRightElement>

        <DatePicker
          // value={value}
          onChange={handleChange}
          calendar={persian}
          locale={persian_fa}
          format="YYYY/MM/DD"
          containerStyle={{ width: "100%" }}
          inputClass="chakra-input"
          style={{
            width: "100%",
            height: "35px",
            padding: "8px 12px 8px 36px",
            border: "1px solid #E2E8F0",
            borderRadius: "8px",
            fontSize: "14px",
            textIndent: '20px',
            zIndex: '9999'
          }}
        />
      </InputGroup>
    </Box>
  );
};

export default JalaliDatePicker;
