import "pretendard/dist/web/variable/pretendardvariable.css";
import "@seed-design/css/base.css";
import { createRoot } from "react-dom/client";
import { Header } from "./Header";
import { Calendar } from "../calendar-widget/Calendar";
import "./theme.css";
import "./page.css";

createRoot(document.getElementById("root")!).render(
  <>
    <a className="skip" href="#schedule">
      본문 바로가기
    </a>
    <Header />
    <main id="schedule" tabIndex={-1}>
      <h1>학과 일정</h1>
      <Calendar />
    </main>
  </>,
);
