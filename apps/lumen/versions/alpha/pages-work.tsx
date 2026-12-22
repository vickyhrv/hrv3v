import { company, contact, home, products, productsPage, services } from '@hrv/core/content'
import { Parallax, ScrubWords } from '@hrv/core/motion'
import { EnquiryForm, LocalTime, Marquee, Picture, ProductBrowser } from '@hrv/core/ui'
import { hubs, model, portfolio } from '../content'
import { Catalogue, Checkpoints, GlowGrid } from './interactive'
import { PageHero } from './PageHero'
import { Arrow, Btn, Display, Eyebrow, Fig, Hi, href, Lead, pad, Panel, Section, Wrap } from './ui'

export function AlphaServices() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Services"
        lines={['From filing', <em key="e">to supply.</em>]}
        body={services.lead}
        image="flask"
        caption="LOT 01 · Evidence the filing needs"
        specs={[
          { k: 'Steps', v: pad(services.steps.length) },
          { k: 'Sites per molecule', v: '02' },
        ]}
      />
      <Section tone="graphite" labelledBy="a3-caps">
        <Wrap>
          <Eyebrow>What we do</Eyebrow>
          <Display id="a3-caps" style={{ margin: '1.25rem 0 clamp(2.5rem, 5vw, 4rem)' }}>
            Five <Hi>steps.</Hi> One team.
          </Display>
          <GlowGrid items={services.steps.map((s, i) => ({ title: s.title, text: s.text, icon: model[i % model.length].icon }))} />
        </Wrap>
      </Section>
      <div className="band" aria-hidden="true">
        <Marquee items={['File', 'Qualify', 'Review', 'Answer', 'Two sites', 'One dossier']} duration={30} className="m" />
      </div>
      <Section labelledBy="a3-principle">
        <Wrap>
          <div className="split">
            <div className="copy">
              <Eyebrow>Our principle</Eyebrow>
              <Display id="a3-principle" style={{ fontSize: 'clamp(2.6rem, 5vw, 5rem)' }}>
                {services.principle.title}
              </Display>
              <Lead>{services.principle.text}</Lead>
            </div>
            <Panel className="pic">
              <Parallax amount={6} style={{ position: 'absolute', inset: 0 }}>
                <Picture name="microscope" sizes="(max-width: 900px) 92vw, 45vw" />
              </Parallax>
              <Fig>LOT 02</Fig>
            </Panel>
          </div>
        </Wrap>
      </Section>
      <Section tone="graphite" labelledBy="a3-resp">
        <Wrap>
          <div className="mission">
            <Eyebrow>Partnerships</Eyebrow>
            <ScrubWords as="h2" id="a3-resp" className="title" dim={0.15}>
              {home.partner.title}
            </ScrubWords>
            <Lead>{home.partner.text}</Lead>
            <div className="actions">
              <Btn to={href('/contact-us/')}>
                Work with us <Arrow />
              </Btn>
            </div>
            <div className="flag" aria-hidden="true" />
          </div>
        </Wrap>
      </Section>
    </>
  )
}

export function AlphaProducts() {
  const [apis, pellets, iv] = portfolio
  const compare = [
    { k: 'Category', v: ['Active pharmaceutical ingredients', 'Duloxetine pellets', 'IV therapy products'] },
    { k: 'In portfolio', v: [apis, pellets, iv].map((p) => pad(p.items.length)) },
    { k: 'For', v: [apis.body, pellets.body, iv.body] },
    { k: 'Answered by', v: ['HRV regulatory team', 'HRV regulatory team', 'HRV regulatory team'] },
  ]
  return (
    <>
      <PageHero
        crumb="Products"
        eyebrow="Portfolio"
        lines={['APIs, pellets', <em key="e">&amp; IV therapy.</em>]}
        body={productsPage.lead}
        image="capsules"
        caption="LOT 01 · From active ingredient to finished format"
        specs={[
          { k: 'APIs', v: pad(apis.items.length) },
          { k: 'Pellets', v: pad(pellets.items.length) },
          { k: 'IV therapy', v: pad(iv.items.length) },
          { k: 'Total', v: pad(products.length) },
        ]}
      />
      <Catalogue
        cta={
          <Btn to={href('/contact-us/')}>
            Request a quote <Arrow />
          </Btn>
        }
      />
      <Section labelledBy="a3-compare">
        <Wrap>
          <Eyebrow>Compare</Eyebrow>
          <Display id="a3-compare" style={{ margin: '1.25rem 0 clamp(2rem, 4vw, 3.5rem)' }}>
            Side by <Hi>side.</Hi>
          </Display>
          <div className="scroll-x" tabIndex={0} role="region" aria-label="Comparison table">
            <table className="compare">
              <caption className="sr-only">Comparison of product categories</caption>
              <thead>
                <tr>
                  <td />
                  {[apis, pellets, iv].map((p) => (
                    <th key={p.id} scope="col">
                      {p.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.map((row) => (
                  <tr key={row.k}>
                    <th scope="row">{row.k}</th>
                    {row.v.map((v, i) => (
                      <td key={i}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Wrap>
      </Section>
      <Checkpoints />
      <Section labelledBy="a3-find">
        <Wrap>
          <Eyebrow>Search</Eyebrow>
          <Display id="a3-find" style={{ margin: '1.25rem 0 clamp(2rem, 4vw, 3.5rem)' }}>
            Find a <Hi>molecule.</Hi>
          </Display>
          <div className="finder">
            <ProductBrowser products={products} enquireHref={href('/contact-us/')} />
          </div>
          <p className="finder-note">{productsPage.cta}</p>
        </Wrap>
      </Section>
    </>
  )
}

export function AlphaContact() {
  return (
    <>
      <PageHero crumb="Contact" eyebrow="Contact us" lines={['Start a', <em key="e">conversation.</em>]} body={contact.title} />
      <Section tone="graphite" label="Enquiry">
        <Wrap>
          <div className="contact-layout">
            <Panel className="form-box">
              <div className="fbar" aria-hidden="true">
                <span>Enquiry form</span>
                <span>REF / HRV-ENQ</span>
              </div>
              <div className="inner">
                <h2>
                  Send an <Hi>enquiry.</Hi>
                </h2>
                <p className="sub">Include the product, destination market and expected volume if you can. Required fields are marked.</p>
                <EnquiryForm className="form" />
              </div>
            </Panel>
            <div className="side">
              <Panel className="pic">
                <Parallax amount={6} style={{ position: 'absolute', inset: 0 }}>
                  <Picture name="lobby" sizes="(max-width: 900px) 92vw, 40vw" />
                </Parallax>
              </Panel>
              <div className="direct">
                <Eyebrow>Head office</Eyebrow>
                <p>
                  {company.legal}, {company.address}
                </p>
                <a href={`mailto:${company.email}`}>{company.email}</a>
                <a href={company.phoneHref} className="phone">
                  {company.phone}
                </a>
              </div>
              <ul className="offices">
                {hubs.map((o, i) => (
                  <li key={o.city}>
                    <span className="n">{pad(i + 1)}</span>
                    <div>
                      <h3>{o.city}</h3>
                      <p>{o.role}</p>
                    </div>
                    <LocalTime tz={o.tz} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Wrap>
      </Section>
    </>
  )
}
