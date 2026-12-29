import { useState } from "react";
import { ActionButton, Icon } from "@seed-design/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EVENTS, DEPT_EVENTS, FIRST_MONTH, LAST_MONTH } from "./events";
import "./calendar.css";

const days = ["일", "월", "화", "수", "목", "금", "토"];
const pad = (n: number) => String(n).padStart(2, "0");
const monthKey = (d: Date) => d.getFullYear() + "-" + pad(d.getMonth() + 1);
function valid(date: string) {
  const d = new Date(date + "T00:00:00");
  return monthKey(d) + "-" + pad(d.getDate()) === date;
}
const events = [
  ...EVENTS.map((e) => ({ ...e, type: "학교" })),
  ...DEPT_EVENTS.map((e) => ({ ...e, type: "학과" })),
]
  .map((e) => ({ ...e, end: e.end || e.start }))
  .filter((e) => {
    const ok = e.name && valid(e.start) && valid(e.end) && e.start <= e.end;
    if (!ok) console.warn("잘못된 일정", e);
    return ok;
  })
  .sort((a, b) => (a.start + a.end).localeCompare(b.start + b.end));
function label(date: string) {
  return (
    date.slice(5).replace("-", ".") +
    " (" +
    days[new Date(date + "T00:00:00").getDay()] +
    ")"
  );
}
function Mark({ type }: { type: string }) {
  return <i aria-hidden className={type === "학교" ? "school" : "dept"} />;
}
export function Calendar() {
  const today = new Date();
  const current = monthKey(today);
  const [month, setMonth] = useState(
    current < FIRST_MONTH
      ? FIRST_MONTH
      : current > LAST_MONTH
        ? LAST_MONTH
        : current,
  );
  const [filter, setFilter] = useState("전체");
  const [year, m] = month.split("-").map(Number);
  const title = year + "년 " + m + "월";
  const offset = new Date(year, m - 1, 1).getDay();
  const count = new Date(year, m, 0).getDate();
  const shown = events.filter(
    (e) =>
      e.start.slice(0, 7) <= month &&
      month <= e.end.slice(0, 7) &&
      (filter === "전체" || filter === e.type),
  );
  function cell(day: number, col: number) {
    if (day < 1 || day > count) return <td key={col} />;
    const key = month + "-" + pad(day);
    const on = shown.filter((e) => e.start <= key && key <= e.end);
    const weekday = col !== 0 && col !== 6;
    const marks = new Set(
      on
        .filter((e) => weekday || (e.type === "학과" && e.start === e.end))
        .map((e) => e.type),
    );
    return (
      <td key={col}>
        <time
          dateTime={key}
          aria-current={
            month === current && day === today.getDate() ? "date" : undefined
          }
        >
          {day}
        </time>
        <div className="marks">
          {[...marks].map((type) => (
            <Mark key={type} type={type} />
          ))}
        </div>
        {on.length > 0 && (
          <span className="sr">
            {on.map((e) => e.type + " " + e.name).join(", ")}
          </span>
        )}
      </td>
    );
  }
  return (
    <div className="schedule">
      <section className="panel calendar" aria-label="월별 달력">
        <div className="toolbar">
          <h2 aria-live="polite">{title}</h2>
          <div className="controls">
            <ActionButton
              size="small"
              variant="neutralOutline"
              layout="iconOnly"
              aria-label="이전 달"
              disabled={month <= FIRST_MONTH}
              onClick={() => setMonth(monthKey(new Date(year, m - 2, 1)))}
            >
              <Icon svg={<ChevronLeft />} />
            </ActionButton>
            <ActionButton
              size="small"
              variant="neutralOutline"
              layout="iconOnly"
              aria-label="다음 달"
              disabled={month >= LAST_MONTH}
              onClick={() => setMonth(monthKey(new Date(year, m, 1)))}
            >
              <Icon svg={<ChevronRight />} />
            </ActionButton>
          </div>
        </div>
        <table aria-label={title + " 달력"}>
          <thead>
            <tr>
              {days.map((d) => (
                <th key={d} scope="col">
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from(
              { length: Math.ceil((count + offset) / 7) },
              (_, week) => (
                <tr key={week}>
                  {days.map((_, col) => cell(week * 7 + col - offset + 1, col))}
                </tr>
              ),
            )}
          </tbody>
        </table>
        <div className="legend">
          <Mark type="학교" />
          학교 일정
          <Mark type="학과" />
          학과 일정
        </div>
      </section>
      <section className="panel agenda" aria-label="일정 목록">
        <div className="toolbar">
          <h2>
            이달의 일정 <span aria-live="polite">{shown.length}건</span>
          </h2>
          <div className="filters" role="group" aria-label="일정 구분">
            {["전체", "학교", "학과"].map((type) => (
              <ActionButton
                size="xsmall"
                variant="ghost"
                key={type}
                aria-pressed={filter === type}
                onClick={() => setFilter(type)}
              >
                {type}
              </ActionButton>
            ))}
          </div>
        </div>
        <ul
          key={month + filter}
          tabIndex={0}
          aria-label={title + " " + filter + " 일정"}
        >
          {shown.map((e) => (
            <li key={e.start + e.name}>
              <div>
                <span className={e.type === "학교" ? "school" : "dept"}>
                  {e.type}
                </span>
                {label(e.start)}
                {e.start !== e.end && " – " + label(e.end)}
              </div>
              {e.name}
            </li>
          ))}
          {!shown.length && <li>등록된 일정이 없습니다.</li>}
        </ul>
      </section>
    </div>
  );
}
