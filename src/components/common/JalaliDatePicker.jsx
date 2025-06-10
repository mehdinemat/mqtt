// components/JalaliDatePicker.js

import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { Box, InputGroup, InputLeftElement, InputRightElement } from "@chakra-ui/react";
import { FaRegCalendarAlt } from "react-icons/fa";
import { CiCalendarDate } from "react-icons/ci";
const JalaliDatePicker = ({ value, onChange }) => {
  return (
    <Box position="relative">
      <InputGroup>
        <InputRightElement pointerEvents="none">
          <CiCalendarDate color="gray" fontSize={'20px'}/>
        </InputRightElement>

        <DatePicker
          value={value}
          onChange={onChange}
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
            textIndent:'20px'
          }}
        />
      </InputGroup>
    </Box>
  );
};

export default JalaliDatePicker;
