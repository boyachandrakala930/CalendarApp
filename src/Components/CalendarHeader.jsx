import React from "react";
import dayjs from "dayjs";

const CalendarHeader = ({ currentMonth, onPrev, onNext }) => {
  return (
    <div className="calendar-header">
        <button onClick={onPrev}>← Prev</button>
        <h2>{currentMonth.format("MMMM YYYY")}</h2>
        <button onClick={onNext}>Next →</button>
    </div>
  );
};

export default CalendarHeader;