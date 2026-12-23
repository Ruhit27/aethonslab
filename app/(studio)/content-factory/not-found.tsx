import Link from "next/link";
import { Title } from "@/components/site/Title";

/** A missing creator page: stays inside the Content Factory, not the Aethon 404. */
export default function ContentFactoryNotFound() {
  return (
    <main className="cf-index">
      <div className="wrap">
        <p className="kicker">404</p>
        <h1 className="sec-title cf-index-title">
          <Title text="No creator here" red="here" />
        </h1>
        <Link href="/content-factory" className="btn btn-red btn-lg">
          See all creators <span className="arr">→</span>
        </Link>
      </div>
    </main>
  );
}
