"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  GalleryHorizontalEnd,
  List,
  MapPin,
  X,
} from "lucide-react";
import menu from "@/lib/menu.json";
import { directions, lastPiece, type Local } from "@/lib/site";
import { Language } from "./Cover";

type Product = (typeof menu)[number]["items"][number];
const signatures = [
  menu[0].items[0],
  menu[1].items[0],
  menu[1].items[9],
  menu[2].items[3],
  menu[4].items[2],
  menu[3].items[0],
  menu[5].items[4],
  menu[7].items[1],
];
const groups = [
  {
    id: "selection",
    name: ["Signatures", "اختياراتنا"],
    items: signatures,
    milk: ["", ""],
  },
  ...menu,
];

export function Price({ l, value }: Local & { value: number }) {
  return (
    <span className="price">
      <bdi>
        {value} {l ? "ر.ق" : "QAR"}
      </bdi>
    </span>
  );
}

export function Menu({ l, initialList }: Local & { initialList: boolean }) {
  const [group, setGroup] = useState(0);
  const [temp, setTemp] = useState("hot");
  const [list, setList] = useState(initialList);
  const [product, setProduct] = useState<Product>();
  const [progress, setProgress] = useState(0);
  const [fits, setFits] = useState(false);
  const gallery = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const section = useRef<HTMLElement>(null);
  const current = groups[group];
  const items = current.items.filter(
    (p) => !group || !p.temp || p.temp === temp,
  );
  const measure = () => {
    const rail = gallery.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setFits(max <= 1);
    setProgress(max > 1 ? Math.min(1, Math.abs(rail.scrollLeft) / max) : 1);
  };
  useEffect(() => {
    const rail = gallery.current;
    if (!rail) return;
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [list, group, temp]);
  useEffect(() => {
    function select(initial = false) {
      setList(new URLSearchParams(location.search).get("view") === "list");
      const cold = location.hash === "#cold";
      const hash = cold
        ? "#cat14"
        : location.hash === "#menu"
          ? "#selection"
          : location.hash;
      const category = groups.findIndex((c) => "#" + c.id === hash);
      if (category < 0) return;
      setGroup(category);
      setTemp(cold ? "cold" : "hot");
      const button = section.current?.querySelector<HTMLElement>(
        "[data-category='" + groups[category].id + "']",
      );
      if (button?.parentElement) {
        const rail = button.parentElement;
        rail.scrollLeft +=
          button.getBoundingClientRect().left -
          rail.getBoundingClientRect().left -
          (rail.clientWidth - button.offsetWidth) / 2;
      }
      section.current?.scrollIntoView({
        behavior:
          initial || matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
      });
    }
    select(true);
    const onLocationChange = () => select();
    function revisit(e: MouseEvent) {
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (link?.hash === location.hash && link.pathname === location.pathname)
        select();
    }
    window.addEventListener("hashchange", onLocationChange);
    window.addEventListener("popstate", onLocationChange);
    document.addEventListener("click", revisit);
    return () => {
      window.removeEventListener("hashchange", onLocationChange);
      window.removeEventListener("popstate", onLocationChange);
      document.removeEventListener("click", revisit);
    };
  }, []);
  function advance(delta: number) {
    const rail = gallery.current;
    if (!rail) return;
    const width =
      rail.children[0].clientWidth + parseFloat(getComputedStyle(rail).gap);
    rail.scrollBy({
      left: width * delta * (l ? -1 : 1),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  function open(item: Product) {
    setProduct(item);
    dialog.current?.showModal();
  }
  const menuFragment = !group
    ? "#menu"
    : temp === "cold"
      ? "#cold"
      : "#" + current.id;
  function chooseView(nextList: boolean) {
    if (list === nextList) return;
    setList(nextList);
    const url = new URL(location.href);
    if (nextList) url.searchParams.set("view", "list");
    else url.searchParams.delete("view");
    url.hash = menuFragment;
    history.replaceState(history.state, "", url);
  }
  return (
    <section
      id="menu"
      ref={section}
      className="paper menu-section"
      aria-labelledby="menu-title"
    >
      <div className="wrap">
        <div className="section-row">
          <h2 id="menu-title">
            {l ? (
              <em>القائمة</em>
            ) : (
              <>
                The <em>menu</em>
              </>
            )}
          </h2>
          <div className="menu-controls">
            <div
              className="view-switch"
              role="group"
              aria-label={l ? "طريقة عرض القائمة" : "Menu view"}
            >
              <button
                type="button"
                aria-pressed={list}
                onClick={() => chooseView(true)}
              >
                <List size={17} aria-hidden="true" />
                {l ? "عرض القائمة" : "List view"}
              </button>
              <button
                type="button"
                aria-pressed={!list}
                onClick={() => chooseView(false)}
              >
                <GalleryHorizontalEnd size={17} aria-hidden="true" />
                {l ? "عرض الصور" : "Photo gallery"}
              </button>
            </div>
            <div className="menu-shortcuts">
              <Language
                l={l}
                suffix={(list ? "?view=list" : "") + menuFragment}
              />
              <a href={directions}>
                <MapPin size={15} aria-hidden="true" />
                {l ? "الاتجاهات" : "Get directions"}
              </a>
            </div>
          </div>
        </div>
        <div
          className="categories"
          aria-label={l ? "الأقسام" : "Menu categories"}
          role="group"
        >
          {groups.map((g, i) => (
            <button
              data-category={g.id}
              key={g.id}
              aria-pressed={group === i}
              onClick={(e) => {
                setGroup(i);
                setTemp("hot");
                history.replaceState(
                  history.state,
                  "",
                  "#" + (i ? g.id : "menu"),
                );
                e.currentTarget.scrollIntoView({
                  block: "nearest",
                  inline: "nearest",
                });
              }}
            >
              {g.name[l]}
            </button>
          ))}
        </div>
        {current.id === "cat14" && (
          <div className="temperatures">
            {["hot", "cold"].map((v, i) => (
              <button
                key={v}
                aria-pressed={temp === v}
                onClick={() => {
                  setTemp(v);
                  history.replaceState(
                    history.state,
                    "",
                    v === "cold" ? "#cold" : "#cat14",
                  );
                }}
              >
                {l ? ["ساخن", "بارد"][i] : ["Hot", "Cold"][i]}
              </button>
            ))}
          </div>
        )}
      </div>
      <div aria-live="polite" className="sr-only">
        {current.name[l]} {items.length}
      </div>
      {list ? (
        <div className="wrap menu-list" key={group + temp}>
          {items.map((p) => (
            <button
              className="item-line"
              key={p.name[0]}
              onClick={() => open(p)}
              aria-haspopup="dialog"
            >
              <Image
                loading="lazy"
                src={p.image}
                alt=""
                width={80}
                height={80}
              />
              <span>
                <span className="list-name">{p.name[l]}</span>
                <small>{p.description[l]}</small>
              </span>
              <Price l={l} value={p.price} />
            </button>
          ))}
        </div>
      ) : (
        <>
          <div
            className="gallery"
            key={group + temp}
            ref={gallery}
            onScroll={measure}
            data-lenis-prevent-touch
          >
            {items.map((p) => (
              <article key={p.name[0]} className="product" data-tilt>
                <figure>
                  <Image
                    src={p.image}
                    alt=""
                    width={840}
                    height={840}
                    loading="lazy"
                  />
                </figure>
                <span className="caption">
                  <strong>{p.name[l]}</strong>
                  <Price value={p.price} l={l} />
                </span>
                <button
                  className="product-open"
                  onClick={() => open(p)}
                  aria-label={p.name[l] + " " + p.price + (l ? " ر.ق" : " QAR")}
                  aria-haspopup="dialog"
                />
              </article>
            ))}
          </div>
          <div className="wrap gallery-tools">
            <div className="track">
              <span
                style={{
                  transform:
                    "scaleX(" +
                    (1 / items.length + progress * (1 - 1 / items.length)) +
                    ")",
                }}
              />
            </div>
            <button
              className="circle"
              aria-label={l ? "الصنف السابق" : "Previous item"}
              disabled={progress < 0.005 || fits}
              onClick={() => advance(-1)}
            >
              <ArrowLeft size={19} className="direction" />
            </button>
            <button
              className="circle"
              aria-label={l ? "الصنف التالي" : "Next item"}
              disabled={progress > 0.995}
              onClick={() => advance(1)}
            >
              <ArrowRight size={19} className="direction" />
            </button>
          </div>
        </>
      )}
      <div className="wrap">
        {current.milk[l] && (
          <p className="milk">
            <strong>{l ? "خيارات الحليب" : "Milk options"}</strong>
            <br />
            {current.milk[l]}
          </p>
        )}
        {current.id === "cat18" && (
          <a href={lastPiece} className="under mt-6">
            {l ? "لاست بيس على إنستغرام" : "Last Piece on Instagram"}
          </a>
        )}
      </div>
      <dialog
        ref={dialog}
        data-lenis-prevent
        aria-labelledby="item-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button
          className="close circle"
          aria-label={l ? "إغلاق" : "Close"}
          onClick={() => dialog.current?.close()}
        >
          <X size={20} />
        </button>
        {product && (
          <div className="detail">
            <Image
              src={product.image}
              width={600}
              height={600}
              alt={product.name[l]}
            />
            <div className="detail-copy">
              <h3 id="item-title">{product.name[l]}</h3>
              <Price l={l} value={product.price} />
              <p>{product.description[l]}</p>
              {current.milk[l] && <p>{current.milk[l]}</p>}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
