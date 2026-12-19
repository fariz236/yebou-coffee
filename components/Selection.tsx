import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import menu from "@/lib/menu.json";
import type { Local } from "@/lib/site";

const favourites = [
  { category: "cat14", name: "Flat White" },
  { category: "cat16", name: "Tamr Matcha" },
  { category: "cat19", name: "Almond Croissant" },
].map(({ category, name }) => {
  const group = menu.find((entry) => entry.id === category)!;
  const item = group.items.find((entry) => entry.name[0] === name)!;
  return { group, item };
});

export function Selection({ l }: Local) {
  return (
    <section
      className="selection wrap"
      id="collection"
      aria-labelledby="focus-title"
    >
      <h2 id="focus-title">
        {l ? (
          <>
            من قائمة <em>يِبو</em>
          </>
        ) : (
          <>
            Yebou <em>favourites</em>
          </>
        )}
      </h2>
      <ul className="favourites">
        {favourites.map(({ group, item }) => (
          <li key={item.name[0]}>
            <a href={"#" + group.id} className="favourite">
              <div className="favourite-photo">
                <Image
                  src={item.image}
                  width={840}
                  height={840}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="favourite-caption">
                <span className="favourite-name">{item.name[l]}</span>
                <bdi className="favourite-price">
                  {item.price} {l ? "ر.ق" : "QAR"}
                </bdi>
                <ArrowUpRight
                  size={18}
                  className="direction"
                  aria-hidden="true"
                />
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
