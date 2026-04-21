import React, { useState, useEffect } from "react";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  format,
  addMonths,
  subMonths,
} from "date-fns";

const Calendar = ({
  selectedDate,
  setSelectedDate,
  tasks,
  getCategoryDotColor,
}) => {
  const [currentMonth, setCurrentMonth] = useState(startOfMonth(selectedDate));

  useEffect(() => {
    setCurrentMonth(startOfMonth(selectedDate));
  }, [selectedDate]);

  const renderHeader = () => {
    const dateFormat = "MMMM yyyy";
    return (
      <div className="calendar-header">
        <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}>
          Prev
        </button>
        <h2>{format(currentMonth, dateFormat)}</h2>
        <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}>
          Next
        </button>
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    const dateFormat = "EEEEEE";
    const startDate = startOfWeek(new Date());

    for (let i = 0; i < 7; i++) {
      const day = addDays(startDate, i);
      days.push(
        <div className="calendar-day-header" key={i}>
          {format(day, dateFormat)}
        </div>
      );
    }

    return <>{days}</>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const formattedDate = format(day, "yyyy-MM-dd");
        const isCurrentMonth = isSameMonth(day, monthStart);
        const isToday = isSameDay(day, new Date());
        const isSelected = isSameDay(day, selectedDate);
        const dayTasks = tasks[formattedDate] || [];

        const cellDate = new Date(day);

        days.push(
          <div
            key={cellDate.toISOString()}
            className={`calendar-cell ${isToday ? "today" : ""} ${
              isSelected ? "selected" : ""
            } ${!isCurrentMonth ? "empty" : ""}`}
            onClick={() => {
              console.log("Clicked:", cellDate);
              setSelectedDate(cellDate);
            }}
          >
            <div className="day-number">{format(cellDate, "d")}</div>
            <div className="task-dots">
              {dayTasks.map((task) => (
                <span
                  key={task.id}
                  className="task-dot"
                  style={{
                    color: getCategoryDotColor(task.category),
                  }}
                >
                  ●
                </span>
              ))}
            </div>
          </div>
        );

        day = addDays(day, 1);
      }

      const rowKey = days[0]?.key || Math.random();
      rows.push(<React.Fragment key={rowKey}>{days}</React.Fragment>);

      days = [];
    }

    return <>{rows}</>;
  };

  return (
    <div className="calendar">
      {renderHeader()}
      <div className="calendar-grid">
        {renderDays()}
        {renderCells()}
      </div>
    </div>
  );
};

export default Calendar;
