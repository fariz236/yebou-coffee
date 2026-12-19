import Image from "next/image";
import { ArrowUpRight, ArrowUp, Plus } from "lucide-react";
import { Language } from "./Cover";
import menu from "@/lib/menu.json";
import {
  address,
  directions,
  hours,
  instagram,
  maps,
  navigation,
  orderUrl,
  phone,
  place,
  type Local,
} from "@/lib/site";

export function Philosophy({ l }: Local) {
  return (
    <section className="philosophy" id="story">
      <div className="frame">
        <div className="statement">
          <p>{l ? "ملاحظة من يِبو" : "A note from Yebou"}</p>
          <h2>
            {l ? (
              <>
                كل كوب، وكل تفصيلة،
                <br />
                <em>نصنعها بعناية.</em>
              </>
            ) : (
              <>
                Every cup, every detail,
                <br />
                <em>made with care.</em>
              </>
            )}
          </h2>
        </div>
        <div className="drifters" aria-hidden="true">
          {[
            "/photos/karkade-wide.avif",
            "/photos/iced-matcha.avif",
            "/menu/47.webp",
          ].map((n) => (
            <Image
              key={n}
              src={n}
              alt=""
              width={420}
              height={560}
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Craft({ l }: Local) {
  const entries = menu[0].items;
  const prices = entries.map((p) => p.price);
  const text = (
    <>
      <div className="brew-copy">
        <h2>{l ? "القهوة المقطّرة" : "The slow pour"}</h2>
        <p>
          {l
            ? "من إيحاءات الكمثرى والمشمش في جيشا كوستاريكا، إلى اليوسفي والكركديه في تشيلتشيلي الإثيوبية."
            : "Pear and apricot in Costa Rica Black Honey Geisha. Mandarin and hibiscus in Ethiopia Chelchele H30. Which will you try first?"}
        </p>
      </div>
      <div className="brew-numbers">
        <div>
          <bdi>{String(entries.length).padStart(2, "0")}</bdi>
          <small>{l ? "خيارات التقطير" : "V60 coffees"}</small>
        </div>
        <div>
          <bdi dir="ltr">
            {Math.min(...prices)}–{Math.max(...prices)}
          </bdi>
          <small>{l ? "ر.ق للكوب" : "QAR per cup"}</small>
        </div>
      </div>
    </>
  );
  return (
    <section className="brew" id="craft">
      <div className="frame">
        <div className="brew-plate">
          <picture>
            <source type="image/avif" srcSet="/photos/v60.avif" />
            <Image
              src={entries[0].image}
              alt={
                l
                  ? "قهوة مقطّرة مع إبريق وكوب على صينية يِبو"
                  : "Yebou V60 coffee with a glass server and cup"
              }
              width={1280}
              height={853}
            />
          </picture>
        </div>
        {text}
        <a className="line-link" href="#cat23">
          {l ? "قائمة التقطير" : "View V60 menu"}
          <ArrowUpRight size={18} className="direction" />
        </a>
      </div>
    </section>
  );
}

export function TakeHome({ l }: Local) {
  const url = orderUrl(
    l
      ? "مرحباً يِبو، أود طلب حبوب قهوة."
      : "Hello Yebou, I’d like to order coffee beans.",
  );
  const item = menu[7].items[1];
  return (
    <section className="home-beans wrap" id="retail">
      <div className="home-title">
        <h2>
          {l ? (
            <>
              قهوتك <em>في البيت</em>
            </>
          ) : (
            <>
              Take <em>home</em>
            </>
          )}
        </h2>
        <p>
          {l
            ? "اختر حبوبك المفضلة من يِبو، وحضّرها على مهل في بيتك."
            : "Brew Yebou at home. Choose a 250 g bag for your next pour-over or a kilo of Brazil Carmo De Minas."}
        </p>
        <a href="#cat26" className="line-link">
          {l ? "تصفّح البن" : "Browse coffee beans"}
          <ArrowUpRight size={17} className="direction" />
        </a>
        {url && (
          <a className="line-link" href={url}>
            {l ? "اطلب عبر واتساب" : "Order on WhatsApp"}
            <ArrowUpRight size={17} className="direction" />
          </a>
        )}
      </div>
      <a className="bag" href="#cat26">
        <Image src={item.image} alt={item.name[l]} width={840} height={840} />
      </a>
      <div className="home-detail">
        <p>{item.name[l]}</p>
        <p>
          <bdi>
            {item.price} {l ? "ر.ق" : "QAR"}
          </bdi>
        </p>
      </div>
    </section>
  );
}

export function Visit({ l }: Local) {
  const whatsapp = orderUrl(l ? "مرحباً يِبو" : "Hello Yebou");
  return (
    <section className="visit" id="visit">
      <div className="wrap">
        <div className="visit-intro">
          <h2>
            {l ? (
              <>
                زورونا <em>في المرخية</em>
              </>
            ) : (
              <>
                Visit us in <em>Al Markhiya</em>
              </>
            )}
          </h2>
          <a className="line-link" href={directions}>
            {l ? "الاتجاهات" : "Get directions"}
            <ArrowUpRight className="direction" size={17} />
          </a>
        </div>
        <div className="local">
          <address>{address[l]}</address>
          <div>
            <dl>
              {hours.map((row) => (
                <div key={row[0]}>
                  <dt>{row[l]}</dt>
                  <dd>
                    <bdi dir="ltr">{row[2]}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            <a
              href="https://restaurantguru.com/Yebou-Specialty-Coffee-Doha"
              className="credit"
            >
              {l ? "المواعيد بحسب" : "Hours via"} Restaurant Guru
            </a>
          </div>
          <div className="contacts">
            <a href={"tel:" + phone}>
              <bdi dir="ltr">+974 7110 0660</bdi>
            </a>
            <a href={instagram}>{l ? "إنستغرام" : "Instagram"}</a>
            {whatsapp && <a href={whatsapp}>{l ? "واتساب" : "WhatsApp"}</a>}
            <a href={maps}>{l ? "خرائط جوجل" : "Google Maps"}</a>
          </div>
        </div>
        <details className="map">
          <summary>
            {l ? "الخريطة" : "Location map"}
            <Plus size={20} strokeWidth={1.4} />
          </summary>
          <iframe
            loading="lazy"
            title={l ? "موقع يِبو" : "Yebou on Google Maps"}
            referrerPolicy="no-referrer"
            src={
              "https://www.google.com/maps?q=" +
              encodeURIComponent(place) +
              "&z=16&hl=" +
              (l ? "ar" : "en") +
              "&output=embed"
            }
            allowFullScreen
          />
        </details>
      </div>
    </section>
  );
}

export function Footer({ l }: Local) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-head">
          <Image src="/yebou.png" alt="Yebou" width={106} height={56} />
          <nav aria-label={l ? "روابط التذييل" : "Footer"}>
            {[navigation[0], navigation[1], navigation[2], navigation[5]].map(
              ([id, en, ar]) => (
                <a href={"#" + id} key={id}>
                  {l ? ar : en}
                </a>
              ),
            )}
            <Language l={l} />
          </nav>
          <a
            className="circle"
            href="#top"
            aria-label={l ? "إلى الأعلى" : "Back to top"}
          >
            <ArrowUp strokeWidth={1.3} />
          </a>
        </div>
        <p className="thanks">
          {l ? (
            <>
              شكرًا لأن يِبو جزء من يومكم.
              <br />
              <em>ونتمنى أن تستمتعوا بكل رشفة.</em>
            </>
          ) : (
            <>
              Thank you for making Yebou a part of your day.
              <br />
              <em>We hope you enjoy every sip.</em>
            </>
          )}
        </p>
        <div className="colophon">
          <span lang="en">Yebou · Doha, Qatar</span>
          <a dir="ltr" href={instagram}>
            @yebou.qa
          </a>
        </div>
      </div>
    </footer>
  );
}
