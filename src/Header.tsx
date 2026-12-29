import { useState, useRef, useEffect } from "react";
import { ActionButton, Icon } from "@seed-design/react";
import { ChevronDown, Menu, X } from "lucide-react";

const mobile = matchMedia("(max-width: 960px)");
export function Header() {
  const [open, setOpen] = useState(false);
  const [meal, setMeal] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const group = useRef<HTMLDivElement>(null);
  function close() {
    setOpen(false);
    setMeal(false);
  }
  useEffect(() => {
    function dismiss(e: Event) {
      if (!(e.target instanceof Element)) return;
      if (!e.target.closest("header")) close();
      else if (!group.current?.contains(e.target)) setMeal(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (open) toggle.current?.focus();
      close();
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    mobile.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
      mobile.removeEventListener("change", close);
    };
  }, [open]);
  const ToggleIcon = open ? X : Menu;
  return (
    <header>
      <div className="bar">
        <a className="brand" href="./">
          <span className="crest" aria-hidden="true" />
          <span>
            AI컴퓨터학과
            <small lang="en">Department of AI and Computer Engineering</small>
          </span>
        </a>
        <ActionButton
          variant="ghost"
          layout="iconOnly"
          ref={toggle}
          className="toggle"
          aria-label="전체 메뉴"
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon svg={<ToggleIcon />} />
        </ActionButton>
        <nav id="navigation" aria-label="주 메뉴" data-open={open}>
          <a aria-current="page" href="#schedule" onClick={close}>
            학과 일정
          </a>
          <div
            className="group"
            ref={group}
            onPointerEnter={(e) => {
              if (!mobile.matches && e.pointerType === "mouse") setMeal(true);
            }}
            onPointerLeave={(e) => {
              if (!mobile.matches && e.pointerType === "mouse") setMeal(false);
            }}
          >
            <ActionButton
              variant="ghost"
              aria-controls="meal-menu"
              aria-expanded={meal}
              onClick={(e) =>
                setMeal(
                  (!mobile.matches &&
                    e.detail > 0 &&
                    matchMedia("(hover:hover)").matches) ||
                    !meal,
                )
              }
            >
              밥약 매칭 <ChevronDown size={16} aria-hidden />
            </ActionButton>
            <ul id="meal-menu" hidden={!meal}>
              <li>교과목 시간표</li>
            </ul>
          </div>
          <span>Q&amp;A</span>
        </nav>
      </div>
    </header>
  );
}
