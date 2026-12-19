import menu from "@/lib/menu.json";
import type { Local } from "@/lib/site";

export function PlainMenu({ l }: Local) {
  return (
    <noscript>
      <section className="paper py-12">
        <div className="wrap">
          {menu.map((category) => (
            <div className="mb-12" key={category.id}>
              <h2 className="mb-6">{category.name[l]}</h2>
              {category.items.map((item) => (
                <div
                  className="flex justify-between gap-6 py-3"
                  key={item.name[0]}
                >
                  <div>
                    <strong>{item.name[l]}</strong>
                    <p>{item.description[l]}</p>
                  </div>
                  <bdi className="whitespace-nowrap">
                    {item.price} {l ? "ر.ق" : "QAR"}
                  </bdi>
                </div>
              ))}
              <p>{category.milk[l]}</p>
            </div>
          ))}
        </div>
      </section>
    </noscript>
  );
}
