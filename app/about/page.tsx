import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Our story",
  description: "PrepperEats started at NC festivals in 2021 and now runs a commercial kitchen making thousands of bags of freeze-dried candy a week.",
};

// Copy below expands on the old site's About text and the team's social posts.
// TODO: have the client review it and add their own words and photos.
export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="kicker kicker-light">Our Story</p>
          <h1>From a Festival Tent to a <em>Full Kitchen</em></h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap story">
          <div className="story-text">
            <p className="lead dark-lead">
              PrepperEats started in 2021 with one freeze dryer and a table at local festivals in Eastern North Carolina.
            </p>
            <p>
              Freeze drying was a prepper thing first: a way to put up fruit, veggies and even meats so they&apos;d last
              for years. Then we tried it on candy. People lined up at the booth for samples, and we&apos;ve been
              making it ever since.
            </p>
            <p>
              Today we run our own commercial kitchen, and we&apos;re in the middle of another expansion that will let
              us make thousands of bags a week. You&apos;ll still find Mark at the booth handing out free samples.
            </p>
            <p>
              We&apos;re proud members of <strong>Got to Be NC</strong>, the state program for products made and grown
              in North Carolina.
            </p>
            <div className="hero-ctas">
              <Link href="/shop" className="btn btn-candy">Shop the Candy</Link>
              <Link href="/find-us" className="btn btn-outline">See Where We&apos;ll Be</Link>
            </div>
          </div>
          <div className="story-photos">
            <div className="photo tall"><Image src={img("booth2")} alt="PrepperEats at a local event" fill sizes="(max-width: 800px) 100vw, 40vw" /></div>
            <div className="photo"><Image src={img("candyTable")} alt="Freeze-dried candy on display" fill sizes="(max-width: 800px) 100vw, 40vw" /></div>
          </div>
        </div>
      </section>
    </>
  );
}
