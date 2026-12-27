// src/components/CalendarComponent.tsx
import { useState } from "react";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import type { Event, View, DateLocalizer } from "react-big-calendar";
import type { FC } from "react";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { enUS } from "date-fns/locale/en-US";
import "react-big-calendar/lib/css/react-big-calendar.css";

const locales = { "en-US": enUS };

const localizer: DateLocalizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const events: Event[] = [
  {
    title: "Guru Purnima and Diksha Mahotsava",
    start: new Date(2027, 6, 18, 5, 0),
    end: new Date(2027, 6, 18, 18, 0),
  },
];

const customStyles = `
  .rbc-calendar { min-width: 100%; overflow-x: auto; }
  .rbc-off-range-bg { background-color: #e5e7eb !important; }
  .rbc-off-range .rbc-button-link { color: #4b5563 !important; }
  .rbc-button-link { color: #111827 !important; font-weight: 600; }
`;

const CalendarComponent: FC = () => {
  const [currentDate, setCurrentDate] = useState(events[0].start);
  const [currentView, setCurrentView] = useState<View>("month");

  return (
    <section
      style={{
        height: "100vh",
        width: "90vw",
        margin: "0 auto",
        contain: "layout style",
      }}
    >
      <style>{customStyles}</style>

      <h2
        style={{
          textAlign: "center",
          fontSize: "3.5rem",
          color: "#B22222",
          margin: "30px 0 20px",
          fontWeight: "600",
        }}
      >
        Upcoming Event
      </h2>

      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500, contain: "content" }}
        date={currentDate}
        onNavigate={(newDate) => setCurrentDate(newDate)}
        view={currentView}
        onView={(newView) => setCurrentView(newView)}
      />
    </section>
  );
};

export default CalendarComponent;
