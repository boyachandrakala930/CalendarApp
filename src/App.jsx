import { useState } from 'react';
import dayjs from "dayjs";
import CalendarHeader from "./Components/CalendarHeader";
import CalendarGrid from "./Components/CalendarGrid";
import events from "./data/events.json";

const App = () => {
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const handlePrev = () => setCurrentMonth(currentMonth.subtract(1, "month"));
  const handleNext = () => setCurrentMonth(currentMonth.add(1, "month"));

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-50 p-4">
      <h1 className="text-3xl font-bold mb-4">My Calendar</h1>
      <CalendarHeader 
      currentMonth = {currentMonth}
      onPrev = {handlePrev}
      onNext = {handleNext} />
      <CalendarGrid currentMonth={currentMonth} events={events} />
      
    </div>
  )
}
export default App;
