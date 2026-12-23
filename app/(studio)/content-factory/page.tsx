import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CREATORS } from "@/components/content-factory/data";
import { Title } from "@/components/site/Title";

export const metadata: Metadata = {
  title: { absolute: "Content Factory" },
  alternates: { canonical: "/content-factory" },
};

/** No hub: a plain list of the three creators. */
export default function ContentFactoryIndex() {
  return (
    <main className="cf-index">
      <div className="wrap">
        <h1 className="sec-title cf-index-title">
          <Title text="Pick a creator" red="creator" />
        </h1>
        <ul className="cf-index-list">
          {CREATORS.map((c) => (
            <li key={c.slug}>
              <Link href={`/content-factory/${c.slug}`} className="cf-index-link">
                <Image src={c.avatar} alt="" width={56} height={56} />
                <span className="cf-index-handle">{c.handle}</span>
                <span className="arr" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
