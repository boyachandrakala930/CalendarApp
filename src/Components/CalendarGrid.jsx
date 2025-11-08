import React from "react";
import dayjs from "dayjs";

const CalendarGrid = ({ currentMonth, events }) => {
  const startOfMonth = currentMonth.startOf("month");
  const endOfMonth = currentMonth.endOf("month");
  const daysInMonth = endOfMonth.date();
  const startDay = startOfMonth.day();

  // Generate days for the grid
  const calendarDays = [];
  for (let i = 0; i < startDay; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(dayjs(currentMonth).date(i));
  }

  const today = dayjs();

  const getEventsForDate = (date) => {
    return events.filter((event) => dayjs(event.date).isSame(date, "day"));
  };

  return (
    <div className="calendar-grid">
  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
    <div key={day} className="day-name">{day}</div>
  ))}

  {calendarDays.map((date, index) => {
    const dayEvents = date ? getEventsForDate(date) : [];
    const isToday = date && date.isSame(today, "day");

    return (
      <div key={index} className={`date-cell ${isToday ? "today" : ""}`}>
        {date && <div className="date-number">{date.date()}</div>}

        {dayEvents.map((event, idx) => (
          <div
            key={idx}
            className={`event ${idx % 2 === 0 ? "" : "alt"}`}
          >
            {event.title}
          </div>
        ))}
      </div>
    );
  })}
</div>
);
};

export default CalendarGrid;