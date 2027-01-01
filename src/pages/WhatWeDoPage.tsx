import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BASE } from '@/lib/assets';
import { CREATIVE_SERVICES } from '@/lib/packages';
import { useRevealAndCounters } from '@/lib/useRevealAndCounters';

const PUBLISHING_HTML = `
<section class="services" id="services">
  <div class="wrap">
    <div class="lead reveal">
      <h2>Self-publishing services, start to finish</h2>
      <p>Choose a package (Essential, Premium or Elite), or pick only the services you need. Every quote is free, with no obligation.</p>
    </div>
    <div class="svc-grid">
      <div class="svc reveal">
        <h3>Editing &amp; proofreading</h3>
        <p>Three levels, depending on what your manuscript needs:</p>
        <ul>
          <li><strong>Developmental editing:</strong> structure, pacing, plot and character.</li>
          <li><strong>Copy editing:</strong> sentence-level clarity, consistency and flow.</li>
          <li><strong>Proofreading:</strong> the final pass for typos and errors.</li>
        </ul>
        <p class="pkg">Proofreading in every package</p>
      </div>
      <div class="svc reveal">
        <h3>Cover design</h3>
        <p>Custom front covers for eBooks, and full wraparound covers (front, spine and back) for print, designed to stand next to traditionally published books in your genre.</p>
        <p class="pkg">Every package</p>
      </div>
      <div class="svc reveal">
        <h3>Formatting &amp; typesetting</h3>
        <p>Your final text becomes an EPUB for e-readers and a print-ready PDF for paperbacks, typeset properly, not just exported.</p>
        <p class="pkg">Every package</p>
      </div>
      <div class="svc reveal">
        <h3>ISBNs &amp; metadata</h3>
        <p>An ISBN for each format, plus your blurb, BISAC categories and keywords, so readers searching for books like yours can find it.</p>
        <p class="pkg">One ISBN in Essential · every format in Premium and Elite</p>
      </div>
      <div class="svc reveal">
        <h3>Distribution</h3>
        <p>Your book on sale on Amazon through KDP, including Amazon.in, and with IngramSpark and Draft2Digital, which reach other online retailers, bookshops and libraries.</p>
        <p class="pkg">Amazon in every package · IngramSpark &amp; Draft2Digital in Premium and Elite</p>
      </div>
      <div class="svc reveal">
        <h3>Launch &amp; marketing</h3>
        <p>An advance review team for day-one ratings, an author website, and targeted ad campaigns to find your first readers.</p>
        <p class="pkg">Elite</p>
      </div>
    </div>
    <div class="svc-cta reveal">
      <a class="pill" href="${BASE}?scroll=quote">Get a free quote</a>
      <a class="pill ghost" href="${BASE}?scroll=packages">Compare packages</a>
    </div>
  </div>
</section>
`;

export function WhatWeDoPage() {
  useRevealAndCounters();
  const [params] = useSearchParams();

  useEffect(() => {
    const target = params.get('scroll');
    if (!target) return;
    const el = document.getElementById(target);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  }, [params]);

  return (
    <>
      <section className="paths page-head" id="paths">
        <div className="wrap">
          <div className="lead reveal">
            <h1 className="eyebrow">Products &amp; Services</h1>
            <h2>Self-publishing &amp; <em>creative ventures</em></h2>
          </div>
          <div className="path-grid">
            <article className="path pub reveal" id="publishing">
              <h3>Self-publishing</h3>
              <p>We edit, design and distribute your book in print and as an eBook. You keep your copyright and choose the services you need, from a final proofread to a full launch.</p>
              <Link className="go" to="/?scroll=submit">Submit a manuscript →</Link>
            </article>
            {CREATIVE_SERVICES.map(({ id, name, description, action }) => (
              <article key={id} className="path mkt reveal" id={id}>
                <h3>{name}</h3>
                <p>{description}</p>
                <Link className="go" to={`/contact?project=${id}`}>{action} →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <div dangerouslySetInnerHTML={{ __html: PUBLISHING_HTML }} />
    </>
  );
}
