const e=`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Pagewren — Reading Tips for Young Readers and the Grown-ups Who Help Them</title>
    <meta name="description" content="Practical, friendly reading tips: reading aloud, building a daily habit, choosing just-right books, and growing vocabulary." />
    <link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%0A%20%20%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2231%22%20fill%3D%22%2324365c%22%20%2F%3E%0A%20%20%3Cpath%20d%3D%22M13%2041c6-3%2013-3%2019%201%206-4%2013-4%2019-1v6c-6-3-13-3-19%201-6-4-13-4-19-1Z%22%20fill%3D%22%23fdfaf4%22%20%2F%3E%0A%20%20%3Cellipse%20cx%3D%2231%22%20cy%3D%2229%22%20rx%3D%2210%22%20ry%3D%227%22%20fill%3D%22%23b04a3a%22%20%2F%3E%0A%20%20%3Ccircle%20cx%3D%2238%22%20cy%3D%2224%22%20r%3D%225%22%20fill%3D%22%23b04a3a%22%20%2F%3E%0A%20%20%3Cpath%20d%3D%22M42.5%2023.5l6%201.5-6%201.5Z%22%20fill%3D%22%23e9c98f%22%20%2F%3E%0A%20%20%3Cpath%20d%3D%22M22%2027l-9-7%203%2010Z%22%20fill%3D%22%23b04a3a%22%20%2F%3E%0A%20%20%3Ccircle%20cx%3D%2239.5%22%20cy%3D%2223%22%20r%3D%221.2%22%20fill%3D%22%23fdfaf4%22%20%2F%3E%0A%3C%2Fsvg%3E" type="image/svg+xml" />
    <style>:root {
  --paper: #fdfaf4;
  --tint: #f4eee2;
  --ink: #22262e;
  --muted: #656b76;
  --rule: #e4dccd;
  --navy: #24365c;
  --brick: #b04a3a;
  --serif: Georgia, "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif;
  --sans: "Gill Sans", "Gill Sans MT", "Segoe UI", Calibri, sans-serif;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--serif);
  font-size: 1.06rem;
  line-height: 1.7;
}

a { color: var(--navy); }

.column { width: min(1040px, 92vw); margin: 0 auto; }

.masthead { text-align: center; padding: 2.4rem 0 1.2rem; }
.masthead a.home { display: inline-flex; flex-direction: column; align-items: center; gap: 0.4rem; text-decoration: none; color: var(--ink); }
.masthead img { width: 56px; height: 56px; }
.masthead .name { font-size: clamp(2.4rem, 6vw, 3.6rem); font-weight: 700; letter-spacing: -0.01em; line-height: 1; }
.masthead .motto { font-style: italic; color: var(--muted); margin: 0.6rem 0 0; }

.sections { border-top: 1px solid var(--ink); border-bottom: 3px double var(--ink); }
.sections ul { list-style: none; margin: 0 auto; padding: 0.55rem 0; display: flex; justify-content: center; flex-wrap: wrap; gap: 0.4rem 2rem; font-family: var(--sans); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.14em; }
.sections a { text-decoration: none; color: var(--ink); }
.sections a:hover { color: var(--brick); }

.layout { display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 3.5rem; padding: 2.6rem 0 3.5rem; }

.meta { font-family: var(--sans); font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.14em; color: var(--brick); margin: 0 0 0.4rem; }

.feature { padding-bottom: 2rem; border-bottom: 1px solid var(--rule); margin-bottom: 1.6rem; }
.feature h1 { font-size: clamp(1.9rem, 4vw, 2.7rem); line-height: 1.15; margin: 0 0 0.8rem; }
.feature p { margin: 0 0 1rem; }
.feature blockquote { margin: 1.4rem 0; padding: 0.2rem 0 0.2rem 1.2rem; border-left: 4px solid var(--brick); font-style: italic; color: var(--muted); }

.post { padding: 1.3rem 0; border-bottom: 1px solid var(--rule); }
.post h2 { font-size: 1.45rem; line-height: 1.25; margin: 0 0 0.4rem; }
.post h2 a { text-decoration: none; color: var(--ink); }
.post h2 a:hover { color: var(--navy); text-decoration: underline; }
.post p { margin: 0; color: var(--muted); }
.more { font-family: var(--sans); font-size: 0.88rem; font-weight: 600; color: var(--navy); cursor: pointer; margin-top: 0.5rem; }
.post details p { margin-top: 0.6rem; color: var(--ink); }

.aside section { background: var(--tint); padding: 1.3rem 1.4rem; margin-bottom: 1.4rem; border-top: 3px solid var(--navy); }
.aside h3 { font-family: var(--sans); font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.14em; margin: 0 0 0.7rem; color: var(--navy); }
.aside p { margin: 0 0 0.6rem; font-size: 0.98rem; }
.aside dl { margin: 0; font-size: 0.96rem; }
.aside dt { font-weight: 700; }
.aside dd { margin: 0 0 0.6rem; color: var(--muted); }
.tags { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 0.4rem; }
.tags li { font-family: var(--sans); font-size: 0.82rem; background: var(--paper); border: 1px solid var(--rule); padding: 0.15rem 0.6rem; border-radius: 3px; }

.colophon { border-top: 3px double var(--ink); padding: 1.8rem 0 2.4rem; text-align: center; font-family: var(--sans); font-size: 0.88rem; color: var(--muted); }
.colophon nav { display: flex; justify-content: center; gap: 1.4rem; margin-bottom: 0.6rem; flex-wrap: wrap; }
.colophon a { color: var(--ink); }

.page { width: min(700px, 92vw); margin: 0 auto; padding: 2.6rem 0 3.5rem; }
.page h1 { font-size: 2.3rem; margin: 0 0 0.3rem; line-height: 1.15; }
.page h2 { font-size: 1.3rem; margin: 2rem 0 0.4rem; }
.page .dated { font-family: var(--sans); color: var(--muted); font-size: 0.9rem; margin: 0 0 1.6rem; }
.page li { margin: 0.35rem 0; }

@media (max-width: 860px) {
  .layout { grid-template-columns: 1fr; gap: 1.5rem; }
}
</style>
  </head>
  <body>
    <header class="masthead">
      <a class="home" href="#">
        <img src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%0A%20%20%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2231%22%20fill%3D%22%2324365c%22%20%2F%3E%0A%20%20%3Cpath%20d%3D%22M13%2041c6-3%2013-3%2019%201%206-4%2013-4%2019-1v6c-6-3-13-3-19%201-6-4-13-4-19-1Z%22%20fill%3D%22%23fdfaf4%22%20%2F%3E%0A%20%20%3Cellipse%20cx%3D%2231%22%20cy%3D%2229%22%20rx%3D%2210%22%20ry%3D%227%22%20fill%3D%22%23b04a3a%22%20%2F%3E%0A%20%20%3Ccircle%20cx%3D%2238%22%20cy%3D%2224%22%20r%3D%225%22%20fill%3D%22%23b04a3a%22%20%2F%3E%0A%20%20%3Cpath%20d%3D%22M42.5%2023.5l6%201.5-6%201.5Z%22%20fill%3D%22%23e9c98f%22%20%2F%3E%0A%20%20%3Cpath%20d%3D%22M22%2027l-9-7%203%2010Z%22%20fill%3D%22%23b04a3a%22%20%2F%3E%0A%20%20%3Ccircle%20cx%3D%2239.5%22%20cy%3D%2223%22%20r%3D%221.2%22%20fill%3D%22%23fdfaf4%22%20%2F%3E%0A%3C%2Fsvg%3E" alt="" width="56" height="56" />
        <span class="name">Pagewren</span>
      </a>
      <p class="motto">Small, steady reading habits for young readers and the grown-ups who help them</p>
    </header>

    <nav class="sections">
      <ul>
        <li><a href="#read-aloud">Reading Aloud</a></li>
        <li><a href="#habits">Habits</a></li>
        <li><a href="#choosing">Choosing Books</a></li>
        <li><a href="#vocabulary">Vocabulary</a></li>
        <li><a href="#printables">Printables</a></li>
      </ul>
    </nav>

    <div class="column layout">
      <main>
        <article class="feature" id="read-aloud">
          <p class="meta">Reading Aloud · 6 min read</p>
          <h1>Keep reading aloud, even after they can read on their own</h1>
          <p>
            Many families stop reading aloud the moment a child can manage a chapter book alone. It feels like a
            milestone, and it is one. But listening and reading are different skills, and children can understand
            stories read to them that are two or three years beyond what they can comfortably read by themselves.
          </p>
          <p>
            Reading aloud lets older kids meet richer vocabulary, longer sentences, and bigger ideas without the
            effort of decoding every word. It also gives you a shared story to talk about at dinner or in the car.
          </p>
          <blockquote>Fifteen minutes, three evenings a week, is plenty. Consistency matters more than length.</blockquote>
          <p>
            Try letting your reader choose every other book, take turns reading pages, and stop at a moment of
            suspense so there is something to look forward to tomorrow.
          </p>
        </article>

        <article class="post" id="habits">
          <p class="meta">Habits · September 30</p>
          <h2><a href="#habits">Building a reading habit in ten minutes a day</a></h2>
          <p>Big reading goals tend to fade by the second week. A tiny, fixed routine is much easier to keep.</p>
          <details>
            <summary class="more">Continue reading</summary>
            <p>
              Attach reading to something that already happens every day, like the bus ride home or the time right
              after brushing teeth. Keep the book in that exact spot. Track days, not pages, on a simple calendar,
              and celebrate a full week rather than a finished book.
            </p>
          </details>
        </article>

        <article class="post" id="choosing">
          <p class="meta">Choosing Books · September 18</p>
          <h2><a href="#choosing">How to find a "just right" book in two minutes</a></h2>
          <p>A book that is too hard turns reading into a chore, and one that is too easy gets boring fast.</p>
          <details>
            <summary class="more">Continue reading</summary>
            <p>
              Open to any page in the middle and read it. If there are no more than four or five words you don't
              know, and you can retell what happened, it's probably a good fit. Interest counts too: a reader who
              loves the topic will happily stretch a little further.
            </p>
          </details>
        </article>

        <article class="post">
          <p class="meta">Comprehension · September 5</p>
          <h2><a href="#choosing">Five questions to ask after any chapter</a></h2>
          <p>Simple questions turn a quiet reading session into a real conversation about the story.</p>
          <details>
            <summary class="more">Continue reading</summary>
            <p>
              What just happened? Who changed the most? What do you think happens next, and why? Which sentence would
              you read to a friend? If you could ask one character a question, what would it be? There are no wrong
              answers, only reasons.
            </p>
          </details>
        </article>

        <article class="post" id="vocabulary">
          <p class="meta">Vocabulary · August 21</p>
          <h2><a href="#vocabulary">Tricky words without stopping the story</a></h2>
          <p>Looking up every unfamiliar word breaks the flow. Context clues usually get readers most of the way.</p>
          <details>
            <summary class="more">Continue reading</summary>
            <p>
              Encourage readers to keep going to the end of the sentence and guess the meaning from what surrounds
              it. Jot the word on a sticky note and look it up after the chapter. Words met this way, in a story the
              reader cares about, tend to stick.
            </p>
          </details>
        </article>

        <article class="post">
          <p class="meta">Habits · August 9</p>
          <h2><a href="#habits">Yes, audiobooks count</a></h2>
          <p>Listening builds vocabulary, background knowledge, and a love of stories, all of which make reading easier.</p>
          <details>
            <summary class="more">Continue reading</summary>
            <p>
              For reluctant readers, following along in the printed book while listening can be a powerful bridge.
              For everyone else, audiobooks are a great way to fit more stories into busy days.
            </p>
          </details>
        </article>
      </main>

      <aside class="aside">
        <section>
          <h3>About Pagewren</h3>
          <p>
            Pagewren is a small blog written by a former school librarian and a few parent volunteers. We share
            simple, tested ideas for helping kids enjoy reading.
          </p>
        </section>
        <section>
          <h3>Reading stages, briefly</h3>
          <dl>
            <dt>Emerging readers</dt>
            <dd>Picture books, rhymes, and lots of rereading favorites.</dd>
            <dt>Early readers</dt>
            <dd>Short sentences, patterned text, and first chapter books.</dd>
            <dt>Fluent readers</dt>
            <dd>Longer novels, nonfiction, and reading to learn.</dd>
          </dl>
        </section>
        <section id="printables">
          <h3>Printables</h3>
          <p>A 30-day reading log, a "book I'd recommend" card, and a family read-aloud planner are free to print and share.</p>
        </section>
        <section>
          <h3>Topics</h3>
          <ul class="tags">
            <li>read-alouds</li>
            <li>reluctant readers</li>
            <li>library visits</li>
            <li>poetry</li>
            <li>nonfiction</li>
            <li>summer reading</li>
          </ul>
        </section>
      </aside>
    </div>

    <footer class="colophon">
      <div class="column">
        <nav>
          <a href="#">Home</a>
          <a href="#">Terms &amp; Conditions</a>
          <a href="#">Privacy Statement</a>
        </nav>
        <p>Pagewren is an independent reading blog. © 2026 Pagewren.</p>
      </div>
    </footer>
  </body>
</html>
`;export{e as default};
