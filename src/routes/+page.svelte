<script lang="ts">
  import { formatDate, posts } from "#lib/posts.js";
  import { site } from "#lib/site.js";

  const recentPosts = posts.slice(0, 3);
</script>

<svelte:head>
  <title>{site.title}</title>
  <meta name="description" content={site.description} />
</svelte:head>

<h1>Hi, I'm Cypress Reed</h1>

<p class="tldr refs">
  I'm an
  <a href="https://electrical.mines.edu" target="_blank">
    electrical engineering student
  </a>
  at Colorado School of Mines. I'm a staff engineer at
  <a href="https://fyralabs.com" target="_blank">Fyra Labs</a> and (formerly) worked
  as a coffee professional. I really like film photography :)
</p>

<h2>Open Source — Fyra Labs</h2>

<div class="accent-section">
  <p class="refs">
    I work with <a href="https://fyralabs.com" target="_blank">Fyra Labs</a>, a
    small open-source team working on
    <a href="https://ultramarine-linux.org" target="_blank">
      Ultramarine Linux
    </a>,
    <a href="https://terrapkg.com" target="_blank">Terra</a>, and
    <a href="https://fyrastack.com" target="_blank">Fyra Stack</a>. Ultramarine
    Linux makes it easy to use Fedora Linux to Do Your Thing. Terra provides
    over 2,000 packages that Fedora doesn't, updated automatically. Fyra Stack
    is a new cloud hosting provider, focused on open-source, honest pricing, and
    doing cool shit.
  </p>
  <p class="refs">
    I work on packaging for Terra and as a software engineer for Fyra Stack. I
    also work more generally on projects for Fyra, like
    <a href="https://github.com/fyralabs/anda" target="_blank">Anda</a> and documentation.
  </p>
  <p>
    <a href="https://fyralabs.com" target="_blank">Explore Fyra Labs&nbsp;→</a>
    &nbsp;·&nbsp;
    <a href="https://fyrastack.com" target="_blank">
      Explore Fyra Stack&nbsp;→
    </a>
  </p>
</div>

<h2>Research</h2>

<div class="featured">
  <div class="card">
    <h3>Glucose Monitoring</h3>
    <p>
      A poster presenting my work on non-invasive glucose monitoring. We're
      working on using an antenna shaped to a person's anatomy to make
      measurements less noisy.
    </p>
    <a href="/assets/petersen_et_al_glucose_monitoring.pdf" target="_blank">
      View the poster&nbsp;→
    </a>
  </div>
  <div class="card">
    <h3>ARC Lab</h3>
    <p>
      I'm part of the Antennas, RFID, and Computational Electromagnetics lab. My
      work focuses on non-invasive glucose monitoring. Currently, I'm working to
      reduce noise in measurements and analysis of measurements to find glucose
      levels.
    </p>
    <a href="https://arc.elsherbeni.com" target="_blank">More info&nbsp;→</a>
  </div>
  <div class="card">
    <h3>Solar Lit Review</h3>
    <p>
      As part of a class on Research Communications in STEM, I wrote a
      literature review on solar panel technologies. I also made a poster and
      presented it for the class.
    </p>
    <a href="/assets/reed_pv_review.pdf" target="_blank">Lit review&nbsp;→</a>
    &nbsp;·&nbsp;
    <a href="/assets/reed_pv_poster.pdf" target="_blank">Poster&nbsp;→</a>
  </div>
</div>

<h2>Teaching — Futures</h2>

<div class="accent-section">
  <p>I'm a teaching assistant for the Futures course at Mines.</p>
  <h3>What is Futures?</h3>
  <p>
    Futures is a newer course in the Mines catalog that is now required for all
    students. Each semester, the roughly 120 students in a section learn about
    how they will impact the future and how the future will impact them. Each
    section has its own "theme," which is revealed during the first week of
    class. Students rotate through 3 of 4 professors. Each professor teaches a
    different topic about how their work relates to the larger theme.
  </p>
  <h3>What does that mean?</h3>
  <p>
    When I took Futures as a freshman, my section was about critical minerals
    and mining. I learned about the social impacts of mining, the economic
    considerations of mining, and mineral processing and supply chains. My
    favorite part of Futures is connecting everything together. Every student
    takes something different away from each of their seminars, and I think it's
    a good way for underclassmen to figure out what they enjoy learning about
    and working on.
  </p>
</div>

{#if recentPosts.length > 0}
  <h2>Writing</h2>

  <ul class="post-list">
    {#each recentPosts as post (post.slug)}
      <li>
        <a href="/blog/{post.slug}">{post.title}</a>
        <span class="muted">· {formatDate(post.date)}</span>
      </li>
    {/each}
  </ul>
  <p>
    <a href="/blog">All posts&nbsp;→</a> &nbsp;·&nbsp;
    <a href="/rss.xml">RSS&nbsp;→</a>
  </p>
{/if}

<div>
  <h2>Contact</h2>
  <ul class="inline-list">
    <li><a href="https://github.com/halfcyan" target="_blank">GitHub</a></li>
    <li><a href="mailto:{site.email}">Email</a></li>
    <li>Signal: halfcyan.91</li>
  </ul>
</div>

<div>
  <h2>Public Keys</h2>
  <ul class="inline-list">
    <li><a href="/ssh-mldsa44-ed25519.pub">SSH (post-quantum)</a></li>
    <li><a href="/ssh-ed25519.pub">SSH (ed25519)</a></li>
    <li><a href="/pgp-pq.asc">PGP (post-quantum)</a></li>
    <li><a href="/pgp.asc">PGP</a></li>
  </ul>
</div>

<style>
  .tldr {
    font-size: 1.1em;
    margin-bottom: 2em;
  }

  .accent-section {
    border-left: 3px solid var(--accent);
    padding-left: 16px;
    margin: 1.5em 0;
  }

  .accent-section h3 {
    font-size: 1.1em;
    margin: 1.5em 0 0.3em;
  }

  .accent-section h3 + p {
    margin-top: 0;
  }

  .featured {
    display: grid;
    gap: 0;
    margin: 1.5em 0;
    grid-template-columns: repeat(2, minmax(220px, 1fr));
  }

  .featured .card:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }

  .card {
    border: 1px solid var(--card-border);
    padding: 20px;
    background: var(--card-bg);
  }

  .card h3 {
    margin-top: 0;
  }

  .post-list {
    padding-left: 1.2em;
  }

  .inline-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0 20px;
    list-style: none;
    padding: 0;
  }

  .inline-list li {
    white-space: nowrap;
  }

  @media (max-width: 520px) {
    .featured {
      grid-template-columns: 1fr;
    }

    .featured .card:last-child {
      grid-column: auto;
    }
  }
</style>
