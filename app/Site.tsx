"use client";
import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { nav, labels, players, pathFor, routes } from "./data";
import Photos from "./Photos";
const ordered=[...players].sort((a,b)=>a[0].split(" ").pop()!.localeCompare(b[0].split(" ").pop()!));
const story = [
  [
    "1991",
    "Europe",
    "Rickey spent eight years working as a golf professional in Europe.",
  ],
  [
    "1999",
    "Daniel Island",
    "He joined the team as Director of Instruction at Daniel Island Club.",
  ],
  [
    "2000",
    "Bulls Bay",
    "Rickey became the first head golf professional at Bulls Bay Golf Club in Awendaw.",
  ],
  [
    "2008",
    "The Ranch",
    "When Bulls Bay opened its teaching facility, Rickey became Director of Instruction. More than 50 of his students have gone on to earn Division I golf scholarships.",
  ],
];
const frames = [
  ["hero", "Awendaw, South Carolina"],
  ["bay", "The Ranch at Bulls Bay"],
  ["ellen", "Ellen Yu"],
  ["rachel", "Rachel Kuehn"],
  ["amanda", "Amanda Sambach"],
  ["clock", "Rickey Sullivan"],
];
export default function Site({
  initial = "",
  assets = {},
}: {
  initial?: string;
  assets?: Record<string, string>;
}) {
  const offline = !!assets.hero;
  const base = offline ? "" : (process.env.NEXT_PUBLIC_BASE_PATH || "");
  const [page, setPage] = useState(initial),
    [menu, setMenu] = useState(false),
    [query, search] = useState(""),
    [frame, show] = useState(-1),
    [pause, stop] = useState(false),
    [draft, save] = useState(""),
    [active, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null),
    root = useRef<HTMLElement>(null);
  const home = !page,
    profile = players.findIndex((p) => pathFor(p) === page),
    p = players[profile];
  const img = (key: string, alt: string, cls = "") => (
    <img className={cls} alt={alt} src={assets[key] || base + "/" + key + ".webp"} />
  );
  const href = (to: string) =>
    offline ? "#/" + to : base + "/" + to + (to ? "/" : "");
  function change(to: string) {
    setPage(to);
    setMenu(false);
    search("");
    save("");
    select(0);
    window.scrollTo(0, 0);
  }
  function go(to: string) {
    if (page === to) {
      change(to);
      return;
    }
    const update = () => {
      history.pushState(null, "", href(to));
      change(to);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) update();
    else
      gsap.fromTo(
        "#wipe",
        { scaleY: 0, transformOrigin: "bottom" },
        {
          scaleY: 1,
          duration: 0.26,
          ease: "power3.inOut",
          onComplete: () => {
            update();
            gsap.to("#wipe", {
              scaleY: 0,
              transformOrigin: "top",
              duration: 0.36,
              ease: "power3.inOut",
            });
          },
        },
      );
  }
  const link = (to: string, label: React.ReactNode, cls = "pill") => (
    <a
      className={cls}
      href={href(to)}
      onClick={(e) => {
        if (!e.metaKey && !e.ctrlKey && !e.shiftKey) {
          e.preventDefault();
          go(to);
        }
      }}
    >
      {label}
    </a>
  );
  useEffect(() => {
    function sync() {
      let path = offline
        ? location.hash.slice(2)
        : location.pathname.slice(base.length).replace(/^\/|\/$/g, "");
      change(routes.includes(path) ? path : "");
    }
    if (offline) sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    document.title =
      (p?.[0] || labels[nav.indexOf(page)]) + " | Rickey Sullivan";
    root.current?.focus({ preventScroll: true });
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        "h1 span",
        { yPercent: 110 },
        { yPercent: 0, stagger: 0.095, duration: 0.85, ease: "expo.out" },
      );
      gsap.fromTo(
        ".hero>img",
        { scale: 1.08 },
        { scale: 1, duration: 1.6, ease: "power3.out" },
      );
      gsap.to(".hero>img", {
        yPercent: 16,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.utils
        .toArray<HTMLElement>(".reveal")
        .forEach((el) =>
          gsap.from(el, {
            y: 45,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 96%", once: true },
          }),
        );
      gsap.utils
        .toArray<HTMLElement>(".mask")
        .forEach((el) =>
          gsap.from(el, {
            clipPath: "inset(0 100% 0 0)",
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 99%", once: true },
          }),
        );
      gsap.utils.toArray<HTMLElement>(".count").forEach((el) => {
        let n = Number(el.dataset.n);
        let value = { x: 0 };
        gsap.to(value, {
          x: n,
          duration: 1.4,
          onUpdate: () => {
            el.textContent = String(Math.round(value.x));
          },
          scrollTrigger: { trigger: el, start: "top 99%", once: true },
        });
      });
    });
    return () => mm.revert();
  }, [page]);
  useEffect(() => {
    if (frame < 0 || pause) return;
    const id = setTimeout(() => {
      if (frame === frames.length - 1) dialog.current?.close();
      else show(frame + 1);
    }, 3000);
    return () => clearTimeout(id);
  }, [frame, pause]);
  const title = (...words: string[]) => (
    <h1>
      {words.map((w, i) => (
        <b key={w}>
          <span>
            {w}
            {i === words.length - 1 && <em>.</em>}
          </span>
        </b>
      ))}
    </h1>
  );
  const screen = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const player = screen.current;
    const onExit = () => {
      if (!document.fullscreenElement && dialog.current?.open) dialog.current.close();
    };
    player?.addEventListener("fullscreenchange", onExit);
    return () => player?.removeEventListener("fullscreenchange", onExit);
  }, []);
  const film = (
    <button
      className="pill"
      onClick={() => {
        show(0);
        stop(false);
        dialog.current?.showModal();
        // Keep the edge-to-edge dialog when fullscreen is unavailable.
        if (document.fullscreenEnabled && !document.fullscreenElement) {
          screen.current?.requestFullscreen?.({ navigationUI: "hide" }).catch(() => {});
        }
      }}
    >
      ▶　Play Film
    </button>
  );
  const display=home?["Jensen Castle","Brendon de Jonge","Rachel Kuehn","Kevin Kisner"].map(name=>players.find(a=>a[0]===name)!):ordered;
  const cards = (
    <div className="cards">
      {display
        .filter((a) =>
          [...a.slice(0, 2), a[4]].join(" ").toLowerCase().includes(query.toLowerCase()),
        )
        .map((a, i) => (
          <article key={a[0]}>
            {link(
              pathFor(a),
              <>
                <figure>{img(a[2], a[0])}</figure>
                <small>{a[1]}　↗</small>
                <h3>{a[0]}</h3>
              </>,
              "",
            )}
          </article>
        ))}
      {!players.some((a) =>
        [...a.slice(0, 2), a[4]].join(" ").toLowerCase().includes(query.toLowerCase()),
      ) && <p>No matches. Try another name or school.</p>}
    </div>
  );
  return (
    <>
      <div id="wipe" />
      <div id="meter" />
      <header className={home ? "over" : ""}>
        {link(
          "",
          <>
            R<i>S</i>
            <em>.</em>
          </>,
          "logo",
        )}
        <nav className={menu ? "open" : ""}>
          {nav.slice(1, 5).map((n, i) => (
            <div key={n}>
              {link(n, labels[i + 1], page === n ? "pill here" : "pill")}
            </div>
          ))}
        </nav>
        {link("contact", "Work With Rickey ↗", "pill orange")}
        <button
          className="pill menu"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? "Close" : "Menu"}
        </button>
      </header>
      <main style={{"--course": "url(" + (assets["london-course"] || base + "/london-course.webp") + ")"} as React.CSSProperties} key={page} ref={root} tabIndex={-1}>
        {home && (
          <>
            <div className="hero">
              {img("hero", "Rickey Sullivan at Bulls Bay")}
              <div className="heroText">
                {title("Rickey", "Sullivan")}
                <div className="sub">
                  Golf Instructor <span> / </span> The Ranch at Bulls Bay
                </div>
              </div>
              {film}
            </div>
            <section className="split intro">
              <div>
                <small>01 / The Teacher</small>
                <h2>At the Ranch</h2>
                <p>
                  Before there was a teaching bay, there was a stretch of ground
                  in Awendaw. Rickey Sullivan was the first head professional at
                  Bulls Bay. He’s been watching swings here since 2000.
                </p>
                {link("about", "Meet Rickey ↗")}
              </div>
              <figure className="mask">
                {img("lesson", "Rickey watching a backswing")}
              </figure>
            </section>
            <div className="stats">
              {[
                [1991, "Professional golf in Europe"],
                [2008, "The Ranch opened"],
                [50, "Division I scholarship recipients"],
              ].map(([n, t]) => (
                <div key={n}>
                  <strong>
                    <span className={n===50?"count":""} data-n={n}>
                      {n}
                    </span>
                    {n === 50 ? "+" : ""}
                  </strong>
                  <small>{t}</small>
                </div>
              ))}
            </div>
          </>
        )}
        {(home || page === "players") && (
          <section>
            <small>02 / Player archive</small>
            {home ? (
              <h2 className="reveal">The Players</h2>
            ) : (
              <>
                {title("The Players")}
                <input
                  type="search"
                  aria-label="Search archive"
                  placeholder="Search by name or school"
                  value={query}
                  onChange={(e) => search(e.target.value)}
                />
              </>
            )}
            {cards}
            {home && link("players", "All 20 players ↗")}
          </section>
        )}
        {page === "about" && (
          <>
            <section className="split">
              <div>
                <small>01 / The Teacher</small>
                {title("Rickey", "Sullivan")}
                <p>
                  Ask Rickey about the players he has taught and you’ll hear
                  about tour winners. The list he’s proudest of is the one he
                  keeps of juniors who earned college scholarships.
                </p>
                {film}
              </div>
              {img("clock", "Rickey with a player beside the tournament clock")}
            </section>
            <section className="timeline">
              <div>
                {img("bay", "An indoor lesson at The Ranch")}
                <h2>At the Ranch</h2>
              </div>
              <div>
                {story.map(([year, name, copy]) => (
                  <article className="reveal" key={year}>
                    <strong>{year}</strong>
                    <h3>{name}</h3>
                    <p>{copy}</p>
                  </article>
                ))}
                {link("players", "Meet the players ↗")}
              </div>
            </section>
          </>
        )}
        {p && (
          <section className="split profile">
            <div>
              {link("players", "← All players")}
              <small>{p[1]}</small>
              {title(...p[0].split(" "))}
              <h2>{p[4]}</h2>
              <p>{p[5]}</p>
              <p>{p[6]}</p>
              {p[2] === "rachel" && (
                <aside className="family">
                  <small>Two generations</small>
                  <h3>The Kuehn family</h3>
                  <p>Brenda Corrie Kuehn introduced Rachel and her brothers to golf. Rickey has worked with Rachel, Brenda and one of Rachel’s brothers.</p>
                  <p>Brenda won the 1986 ACC individual championship for Wake Forest. The university inducted her into its Sports Hall of Fame in 1999, and the Carolinas Golf Hall of Fame selected her for its Class of 2027.</p>
                  <a className="pill" href="https://carolinasgolf.org/news/brenda-kuehn-and-todd-white-named-to-carolinas-golf-hall-of-fame-class-of-2027" target="_blank" rel="noreferrer">Brenda’s Hall of Fame selection ↗</a>
                </aside>
              )}
              {p[7] && <a className="pill" href={p[7]} target="_blank" rel="noreferrer">
                {p[8]} ↗
              </a>}
            </div>
            <Photos key={p[0]} name={p[0]} base={base} assets={assets}/>
            {link(pathFor(ordered[(ordered.indexOf(p)+1)%ordered.length]), "Next player →")}
          </section>
        )}
        {(home || page === "instruction") && (
          <section className="dark split">
            <div>
              <small>03 / Instruction</small>
              {home ? <h2>Inside a Lesson</h2> : title("Inside a", "Lesson")}
              <h3>Half speed</h3>
              <p>
                How slowly can you make the change and still hit the ball? In a
                lesson with Ellen Yu, Rickey shows why an advanced player might
                spend time rehearsing at half speed.
              </p>
              {home ? (
                link("instruction", "See the lesson ↗")
              ) : (
                <>
                  <a
                    className="pill orange"
                    target="_blank"
                    rel="noreferrer"
                    href={players[2][7]}
                  >
                    Watch Ellen on Instagram ↗
                  </a>
                  <div className="topics">
                    {["Full swing", "Short game", "Playing lessons"].map(
                      (s, i) => (
                        <button
                          key={s}
                          className={"pill " + (active === i ? "here" : "")}
                          onClick={() => select(i)}
                        >
                          {s}
                        </button>
                      ),
                    )}
                  </div>
                  <p key={active} className="fade">
                    {
                      [
                        "Bring the shot that keeps showing up under pressure. Start with its flight, then look at the movement behind it.",
                        "Choose a landing spot and try reaching it with different clubs. Watch how much of the shot happens after the first bounce.",
                        "Take the work onto the course. Pick a target, choose a club and see what changes when the lie is uneven.",
                      ][active]
                    }
                  </p>
                </>
              )}
            </div>
            <figure className="mask instruction">
              {img(
                home ? "lesson" : "ellen",
                home ? "Rickey observing a swing" : "Ellen Yu rehearsing",
              )}
              {!home && <svg viewBox="0 0 724 938" aria-hidden="true">
                <path
                  d="M230 732 C430 701 602 700 722 729"
                  fill="none"
                  stroke="#ff6200"
                  strokeWidth="2"
                  pathLength="1" strokeDasharray="1" strokeLinecap="round" vectorEffect="non-scaling-stroke"
                />
              </svg>}
            </figure>
          </section>
        )}
        {(home || page === "the-ranch") && (
          <section className="split">
            <div>
              <small>04 / Awendaw, SC</small>
              {home ? <h2>The Ranch</h2> : title("The Ranch")}
              <p>
                At Bulls Bay, a player can work through a swing change under
                cover, then step outside to see what the ball does in the wind.
              </p>
              {home ? (
                link("the-ranch", "Explore The Ranch ↗")
              ) : (
                <>
                  <p>
                    The Ranch opened in 2008. Practice areas support full swing,
                    putting and short game work. Bulls Bay is a private club.
                    Confirm your appointment and access before traveling.
                  </p>
                  <h3>995 Bulls Bay Drive</h3>
                  <p>Awendaw, SC 29429</p>
                  <a
                    className="pill"
                    href="https://maps.google.com/?q=Bulls+Bay+Golf+Club+Awendaw+SC"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Directions ↗
                  </a>
                </>
              )}
            </div>
            {img("bay", "Instruction inside The Ranch")}
          </section>
        )}
        {page === "contact" && (
          <section className="split">
            <div>
              <small>05 / Lesson inquiry</small>
              {title("Work with", "Rickey")}
              <p>
                Tell Rickey what’s happening on the course and when you’d like
                to visit Awendaw.
              </p>
              <p>
                Preview. This form creates a local draft only. Nothing
                is sent.
              </p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                save(
                  Array.from(new FormData(e.currentTarget).entries())
                    .map(([k, v]) => k + " — " + v)
                    .join("\n"),
                );
              }}
              onChange={() => save("")}
            >
              {[
                "Name",
                "Email",
                "Phone",
                "Location",
                "Preferred dates",
                "Playing level / handicap",
              ].map((s, i) => (
                <label key={s}>
                  {s}
                  <input
                    required={i < 2}
                    name={s}
                    type={i === 1 ? "email" : i === 2 ? "tel" : "text"}
                  />
                </label>
              ))}
              <label>
                Player
                <select name="Player">
                  <option>Adult</option>
                  <option>Junior (parent or guardian inquiry)</option>
                </select>
              </label>
              <label>
                Lesson
                <select name="Lesson">
                  <option>Individual</option>
                  <option>Competitive junior</option>
                  <option>College / professional</option>
                  <option>On course</option>
                </select>
              </label>
              <label>
                Goals and optional swing video link
                <textarea name="Goals" required />
              </label>
              <button className="pill orange">Review inquiry ↗</button>
              {draft && (
                <div role="status">
                  <pre>{draft}</pre>
                  <a
                    download="inquiry.txt"
                    className="pill"
                    href={
                      "data:text/plain;charset=utf-8," +
                      encodeURIComponent(draft)
                    }
                  >
                    Save draft ↓
                  </a>
                </div>
              )}
            </form>
          </section>
        )}
        <footer className="dark">
          {page !== "contact" && (
            <div className="reveal">
              {link(
                "contact",
                <>
                  Work with Rickey <em>↗</em>
                </>,
                "big",
              )}
            </div>
          )}
          <div className="flex flex-wrap justify-between gap-4">
            {link("", "RS. / Awendaw, SC", "")}
            <button onClick={() => window.scrollTo({ top: 0 })}>
              Back to top ↑
            </button>
          </div>
        </footer>
      </main>
      <dialog className="cinema" ref={dialog} aria-label="Rickey Sullivan film" onClose={() => {
        show(-1);
        if (document.fullscreenElement === screen.current && screen.current) {
          document.exitFullscreen().catch(() => {});
        }
      }}>
        <div ref={screen} className="film-screen">
        {frame >= 0 && (
          <>
            <div
              className="shot"
              data-photo={frames[frame][0]}
              key={frame}
              style={{ animationPlayState: pause ? "paused" : "running" }}
            >
              {img(frames[frame][0], frames[frame][1], "still")}
              <h2>{frames[frame][1]}</h2>
            </div>
            <div className="controls">
              <button className="pill" onClick={() => stop(!pause)}>
                {pause ? "Play" : "Pause"}
              </button>
              <button
                className="pill"
                onClick={() => show((frame + 1) % frames.length)}
              >
                Next →
              </button>
              <button className="pill" onClick={() => dialog.current?.close()}>
                Close ×
              </button>
            </div>
          </>
        )}
        </div>
      </dialog>
    </>
  );
}
