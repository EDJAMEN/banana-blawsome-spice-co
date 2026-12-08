import Image from "next/image";
import RadioPlayer from "./components/RadioPlayer";
import TvPlayer from "./components/TvPlayer";
import DocAccordion from "./components/DocAccordion";
import ScrollWords from "./components/ScrollWords";
import Twist from "./components/Twist";
import HeroPin from "./components/HeroPin";
import SwotStack from "./components/SwotStack";
import {
  contact,
  docs,
  heroIngredients,
  ingredients,
  research,
  twistPacks,
  twistPicks,
  sensory,
  specs,
  swot,
  team,
  tvChapters,
} from "./content";

const Arrow = ({ d = "ne" }: { d?: "ne" | "down" | "right" }) => (
  <svg className={`arrow arrow-${d}`} viewBox="0 0 16 16" width="14" height="14" aria-hidden>
    <path d="M3 13L13 3M5 3h8v8" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const marquee = [
  "Puso ng Saging",
  "Monggo",
  "Plant-based",
  "Locally sourced",
  "Golden & crispy",
  "Made in Bukidnon",
  "Healthy, Not Guilty",
];

export default function Home() {
  return (
    <main>
      {/* ---------- HERO ---------- */}
      <HeroPin>
      <section className="hero">
        <Image src="/images/blossom-hero.jpg" alt="A banana blossom hanging below a bunch of green bananas" fill priority className="hero-bg" sizes="100vw" />
        <div className="hero-shade" />

        <nav className="nav">
          <a href="#top" className="brand">
            <Image src="/images/logo.jpg" alt="" width={36} height={36} />
            <span>Banana Blawsome</span>
          </a>
          <div className="nav-links">
            <a href="#story">Story</a>
            <a href="#product">Product</a>
            <a href="#ingredients">Ingredients</a>
            <a href="#research">Research</a>
            <a href="#tv">Watch</a>
          </div>
          <a href="#buy" className="pill pill-light">Order a tub</a>
        </nav>

        <div className="hero-copy" id="top">
          <p className="eyebrow light">Banana blossom &amp; monggo patty</p>
          <h1>
            <span className="hl"><span style={{ "--d": "0.15s" } as React.CSSProperties}>Healthy,</span></span>{" "}
            <span className="hl"><span style={{ "--d": "0.3s" } as React.CSSProperties}><em>not</em></span></span>
            <br />
            <span className="hl"><span style={{ "--d": "0.45s" } as React.CSSProperties}>guilty.</span></span>
          </h1>
          <p className="hero-sub">
            Golden, crispy and plant-based. Puso ng saging and monggo, made into a patty you can enjoy without a second
            thought.
          </p>
          <div className="hero-cta">
            <a href="#ingredients" className="pill pill-light">
              What&apos;s inside <Arrow d="right" />
            </a>
            <a href="#tv" className="pill pill-ghost">Watch the commercial</a>
          </div>
        </div>

        <div className="hero-plate">
          <div className="plate-in">
            <svg className="plate-ring" viewBox="0 0 200 200" aria-hidden>
              <defs>
                <path id="pr" d="M100 100m-92 0a92 92 0 1 1 184 0a92 92 0 1 1 -184 0" />
              </defs>
              <text>
                <textPath href="#pr" textLength="570">GOLDEN · CRISPY · PLANT-BASED · PUSO NG SAGING · MONGGO ·</textPath>
              </text>
            </svg>
            <div className="plate-photo">
              <Image src="/images/patty-sizzle.jpg" alt="Three banana blossom and monggo patties sizzling golden in a pan" fill priority sizes="(max-width: 1000px) 80vw, 36vw" />
            </div>
            <div className="glass plate-stat">
              <div className="ring" style={{ "--p": 88 } as React.CSSProperties}>
                <span>88%</span>
              </div>
              <p className="glass-s">of tasters would eat it again</p>
            </div>
          </div>
          {[...heroIngredients, ...ingredients].map((g, i) => (
            <span className="orbit" key={g.name} style={{ "--a": `${i * 36 - 72}deg`, "--k": i } as React.CSSProperties} aria-hidden>
              <b>{g.name}</b>
              <small>{g.en}</small>
            </span>
          ))}
        </div>

        <p className="hero-final" aria-hidden>
          Ten honest ingredients. <em>One golden patty.</em>
        </p>
      </section>
      </HeroPin>

      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[...marquee, ...marquee, ...marquee].map((m, i) => (
            <span key={i}>
              {m} <b>✦</b>
            </span>
          ))}
        </div>
      </div>

      {/* ---------- STORY ---------- */}
      <section className="section story" id="story">
        <div className="split" data-reveal>
          <div>
            <p className="eyebrow">Our story</p>
            <h2>
              A patty <em>grown</em> from what the farm leaves behind.
            </h2>
          </div>
          <div className="story-text">
            <p>
              Bukidnon grew about 81.3% of Northern Mindanao&apos;s major fruit crops in 2024. Where there are banana
              farms, there are banana blossoms, and many of them go unused.
            </p>
            <p>
              Banana Blawsome Spice Co. turns them into food. We mix banana blossom with monggo to make a familiar,
              filling patty that is affordable, quick to cook, and made from local farm produce.
            </p>
          </div>
        </div>

        <ScrollWords
          text="Every banana bunch ends in a flower that most farms leave behind. We fry it golden with monggo, so eating well never feels like a sacrifice. Healthy, not guilty."
          accent={["flower", "golden", "Healthy", "not", "guilty"]}
        />

        <div className="bento">
          <figure className="bento-photo" data-reveal>
            <Image src="/images/blossom-tree.jpg" alt="Banana blossom on the tree" fill sizes="(max-width: 1000px) 100vw, 48vw" />
            <figcaption>
              <span className="chip">Puso ng saging</span>
              <p>The flower at the end of a banana bunch, rich in fiber and naturally meaty.</p>
            </figcaption>
          </figure>

          <div className="tile tile-fiber" data-reveal>
            <span className="tile-art" aria-hidden />
            <p className="tile-big">Fiber</p>
            <h3>High in fiber</h3>
            <p>Banana blossom gives each patty fiber and a meaty, fibrous bite.</p>
          </div>

          <div className="tile tile-protein" data-reveal style={{ transitionDelay: "80ms" }}>
            <span className="tile-art" aria-hidden />
            <p className="tile-big">Monggo</p>
            <h3>Plant protein</h3>
            <p>Monggo adds protein and a smooth, creamy center.</p>
          </div>

          <div className="tile tile-budget" data-reveal style={{ transitionDelay: "160ms" }}>
            <p className="tile-big">₱50</p>
            <h3>Easy on the budget</h3>
            <p>₱50 for a tub of three, priced for a student allowance.</p>
          </div>

          <div className="tile tile-planet" data-reveal style={{ transitionDelay: "240ms" }}>
            <svg className="tile-loop" viewBox="0 0 100 100" aria-hidden>
              <path d="M50 12a38 38 0 1 1-33 19" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              <path d="M8 24l9 9 10-8" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h3>Kind to the planet</h3>
            <p>Packed in reusable tubs, and made from local farm produce.</p>
          </div>
        </div>
      </section>

      {/* ---------- PRODUCT ---------- */}
      <section className="section product" id="product">
        <div className="product-inner">
          <div className="product-media" data-reveal>
            <div className="pan">
              <Image src="/images/patty-pan.jpg" alt="Three banana blossom and monggo patties frying in a pan" fill sizes="(max-width: 1000px) 80vw, 34vw" />
            </div>
            {[
              ["3", "patties per tub"],
              ["67.5 g", "net weight"],
              ["Frozen", "keep until cooking"],
            ].map(([v, l], i) => (
              <span className={`callout callout-${i}`} key={l}>
                <b>{v}</b>
                {l}
              </span>
            ))}
            <span className="stamp">
              <svg viewBox="0 0 100 100" aria-hidden>
                <defs>
                  <path id="c" d="M50 50m-38 0a38 38 0 1176 0a38 38 0 11-76 0" />
                </defs>
                <text>
                  <textPath href="#c" textLength="234">HEALTHY · NOT · GUILTY · BANANA BLAWSOME ·</textPath>
                </text>
              </svg>
              <b>₱50</b>
            </span>
          </div>
          <div className="product-copy" data-reveal>
            <p className="eyebrow light">The product</p>
            <h2>
              Golden, crispy, and <em>honest</em> in every bite.
            </h2>
            <p className="muted-light">
              Each tub holds three banana blossom and monggo patties, portioned, clean, and ready to cook.
            </p>
            <ol className="cook">
              {[
                ["Keep frozen", "Store the tub in the freezer until you are ready to eat."],
                ["Fry on low heat", "Cook in a little oil until both sides are golden brown."],
                ["Serve your way", "With rice, with bread, or straight from the plate."],
              ].map(([t, d], i) => (
                <li key={t}>
                  <span>0{i + 1}</span>
                  <div>
                    <b>{t}</b>
                    <p>{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <dl className="specs">
              {specs.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---------- INGREDIENTS ---------- */}
      <section className="section" id="ingredients">
        <div className="split" data-reveal>
          <div>
            <p className="eyebrow">Ingredients</p>
            <h2>
              Ten ingredients. <em>Nothing</em> to hide.
            </h2>
          </div>
          <p className="muted">
            Two stars from the farm, plus the everyday seasonings found in any Filipino kitchen. That is the whole list.
          </p>
        </div>

        <div className="hero-ings">
          {heroIngredients.map((h, i) => (
            <article className="hero-ing" key={h.name} data-reveal style={{ transitionDelay: `${i * 100}ms` }}>
              <span className="num">0{i + 1}</span>
              <h3>{h.name}</h3>
              <p className="en">{h.en}</p>
              <p>{h.note}</p>
            </article>
          ))}
        </div>

        <ol className="ing-list">
          {ingredients.map((g, i) => (
            <li key={g.name} data-reveal>
              <span className="num">{String(i + 3).padStart(2, "0")}</span>
              <span className="ing-name">{g.name}</span>
              <span className="ing-en">{g.en}</span>
              <span className="ing-role">{g.role}</span>
            </li>
          ))}
        </ol>
        <p className="allergen">
          <b>Allergen note:</b> contains egg, wheat (flour) and soy (toyo).
        </p>
      </section>

      {/* ---------- TASTE TEST ---------- */}
      <section className="section proof" id="proof">
        <div className="split" data-reveal>
          <div>
            <p className="eyebrow">Tasted &amp; rated</p>
            <h2>
              50 tasters. <em>Zero</em> said no.
            </h2>
          </div>
          <p className="muted">
            On September 17, 2026, we served fresh patties at the CMU Founding Anniversary and Alumni Homecoming. Nobody
            disliked the patty overall, and nobody said they wouldn&apos;t eat it again.
          </p>
        </div>
        <div className="stats">
          {sensory.map((s, i) => (
            <div className="stat" key={s.label} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <p className="stat-v">
                {s.value}
                <small>%</small>
              </p>
              <p className="stat-l">{s.label}</p>
              <p className="stat-s">{s.sub}</p>
            </div>
          ))}
        </div>
        <div className="improve" data-reveal>
          <p className="eyebrow">What we&apos;re working on</p>
          <div className="bars">
            <div>
              <span>A crispier outer crust</span>
              <i style={{ "--w": "50%" } as React.CSSProperties} />
              <b>50%</b>
            </div>
            <div>
              <span>Adjusting the salt and spice level</span>
              <i style={{ "--w": "40%" } as React.CSSProperties} />
              <b>40%</b>
            </div>
          </div>
          <p className="muted small">
            These are the areas our tasters most wanted improved. Our first batch was 30 patties packed into 10 tubs, made
            with ₱300 in capital.
          </p>
        </div>
      </section>

      {/* ---------- RESEARCH ---------- */}
      <section className="section research" id="research">
        <div className="split" data-reveal>
          <div>
            <p className="eyebrow">Research &amp; documents</p>
            <h2>
              The <em>paper trail</em> behind the patty.
            </h2>
          </div>
          <p className="muted">
            Every decision is backed by study. We surveyed buyers in Maramag, Bukidnon, ran a sensory evaluation, and
            planned our marketing on paper first. Open any report below, and save the market research for last.
          </p>
        </div>

        <div data-reveal>
          <DocAccordion docs={docs} />
        </div>

        <SwotStack quads={swot} />
      </section>

      {/* ---------- TV ---------- */}
      <section className="section tv-sec" id="tv">
        <div className="split" data-reveal>
          <div>
            <p className="eyebrow">On screen</p>
            <h2>
              Now <em>showing</em>: our TV commercial.
            </h2>
          </div>
          <p className="muted">
            Two minutes from market to plate: buying the puso, slicing it, frying the patties, and the taste test at the
            table. Pick a scene on the film strip to jump straight to it.
          </p>
        </div>
        <div data-reveal>
          <TvPlayer src="/media/tv-commercial.mp4" poster="/images/tv-poster.jpg" chapters={tvChapters} />
        </div>
      </section>

      {/* ---------- RADIO ---------- */}
      <section className="section radio-sec" id="radio">
        <div className="radio-inner">
          <div className="radio-copy" data-reveal>
            <p className="eyebrow light">On air</p>
            <h2>
              Turn it up. Our <em>radio</em> spot.
            </h2>
            <p className="muted-light">
              A 60-second radio advertisement for the Banana Blossom with Monggo Patty. Press the record to play.
            </p>
            <a href="/media/radio-ad.mp4" download className="pill pill-light">
              Download the ad <Arrow d="down" />
            </a>
          </div>
          <div data-reveal>
            <RadioPlayer src="/media/radio-ad.mp4" />
          </div>
        </div>
      </section>

      {/* ---------- THE TWIST (market research) ---------- */}
      <Twist packs={twistPacks} picks={twistPicks} stats={research} />

      {/* ---------- WHERE TO BUY ---------- */}
      <section className="section buy" id="buy">
        <div className="split" data-reveal>
          <div>
            <p className="eyebrow">Where to buy</p>
            <h2>
              Get a tub on <em>campus</em>.
            </h2>
          </div>
          <p className="muted">
            We sell directly around Central Mindanao University. Pre-order through Facebook or Messenger, then pick up
            your tubs on campus.
          </p>
        </div>

        <div className="steps">
          {[
            ["Message us", "Pre-order through Banana Blawsome Spice Co. on Facebook or Messenger, or send us a text."],
            ["Choose your tubs", "₱50 a tub, three patties each. Order as many as you need."],
            ["Pick up on campus", "Collect your order at a pickup spot around CMU, or ask us about direct delivery."],
          ].map(([t, d], i) => (
            <div className="step" key={t} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="num">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>

        <div className="contact" data-reveal>
          <div>
            <p className="eyebrow light">Say hello</p>
            <p className="contact-big">Hungry? We&apos;re one message away.</p>
            <p className="muted-light">{contact.place}</p>
          </div>
          <div className="contact-links">
            <a href={contact.facebook} target="_blank" rel="noopener" className="contact-link">
              <span>Facebook</span>
              Banana Blawsome Spice Co.
              <Arrow />
            </a>
            <a href={`mailto:${contact.email}`} className="contact-link">
              <span>Email</span>
              {contact.email}
              <Arrow />
            </a>
            <a href={`tel:${contact.phone}`} className="contact-link">
              <span>Call or text</span>
              {contact.phone}
              <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="footer">
        <div className="footer-top">
          <div>
            <p className="eyebrow light">The team</p>
            <ul className="team">
              {team.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow light">A student agribusiness project</p>
            <p className="muted-light">
              BS Agribusiness Management 3A
              <br />
              Central Mindanao University
              <br />
              Adviser: Dr. Hazel E. Soliven
            </p>
          </div>
          <div>
            <p className="eyebrow light">Explore</p>
            <p className="footer-links">
              <a href="#product">Product</a>
              <a href="#ingredients">Ingredients</a>
              <a href="#research">Research</a>
              <a href="#buy">Where to buy</a>
              <a href={contact.facebook} target="_blank" rel="noopener">
                Facebook
              </a>
            </p>
          </div>
        </div>
        <p className="wordmark">
          Banana <em>Blawsome</em>
        </p>
        <p className="footer-base">
          <span>© 2026 Banana Blawsome Spice Co.</span>
          <span>Healthy, Not Guilty.</span>
        </p>
      </footer>
    </main>
  );
}
