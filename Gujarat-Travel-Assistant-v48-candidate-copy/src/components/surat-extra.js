'use client';

// Extra sections for the Surat Explorer plan: food, markets, getting around and essentials.
import Link from './L';
import { useLang } from '../lib/i18n';
import { mapsSearch } from '../lib/format';
import { paths } from '../lib/paths';
import { suratFood, suratMarkets, suratAround, suratEssentials } from '../data/surat-extra';

export default function SuratExtras() {
  const { t, tx } = useLang();
  const small = { fontSize: 13, marginTop: 2 };
  return (
    <>
      <section id="sx-essentials-food" className="card fact" style={{ scrollMarginTop: 80 }}>
        <h2>{tx({ gu: 'સુરતી ભોજન અને ટેક્સટાઇલ શોપિંગ', en: 'Surti food & textile shopping' })}</h2>
        <p className="note">{tx({ gu: 'વાનગીઓનું વર્ણન સામાન્ય છે. વેપારીઓના ભાવ અહીં લખ્યા નથી; Google Maps શોધ વાપરો.', en: 'Dish descriptions are general. Vendor prices are not listed here; use the Google Maps search.' })}</p>
        <h3 style={{ marginTop: 10 }}>{tx({ gu: 'અવશ્ય ચાખવા જેવી વાનગીઓ', en: 'Must-try Surti specialties' })}</h3>
        <ul className="grid" style={{ marginTop: 8 }}>
          {suratFood.map((f) => (
            <li key={f.id} className="card">
              <span className="dist">{tx(f.tag)}</span>
              <h3>{tx(f.name)}</h3>
              <p>{tx(f.desc)}</p>
              <a target="_blank" rel="noopener noreferrer" href={mapsSearch(f.q + ' Surat Gujarat')}>
                {tx({ gu: 'Google Maps પર શોધો', en: 'Search on Google Maps' })}
              </a>
            </li>
          ))}
        </ul>
        <p style={small}>
          <Link href={paths.food}>
            <b>{t('toolFood')} →</b>
          </Link>
        </p>
        <h3 style={{ marginTop: 16 }}>{tx({ gu: 'ટેક્સટાઇલ માર્કેટ અને બજાર', en: 'Textile markets & bazaars' })}</h3>
        <ul className="grid" style={{ marginTop: 8 }}>
          {suratMarkets.map((m) => (
            <li key={m.id} className="card">
              <h3>{tx(m.name)}</h3>
              <p>{tx(m.desc)}</p>
              {m.notice ? <p className="note">{tx(m.notice)}</p> : null}
              <a target="_blank" rel="noopener noreferrer" href={mapsSearch(m.q)}>
                {tx({ gu: 'Google Maps પર શોધો', en: 'Search on Google Maps' })}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="sx-around" className="card fact" style={{ scrollMarginTop: 80 }}>
        <h2>{tx({ gu: 'સુરતમાં ફરવા માટે', en: 'Getting around Surat' })}</h2>
        <ul className="items" style={{ marginTop: 8 }}>
          {suratAround.map((a) => (
            <li key={a.id}>
              <b>{tx(a.title)}</b>
              <div style={small}>{tx(a.body)}</div>
            </li>
          ))}
        </ul>
        <p className="note">{tx({ gu: 'બસ અને મેટ્રોની માહિતી સત્તાવાર સ્ત્રોત સાથે ચકાસ્યા પછી જ અહીં ઉમેરાશે.', en: 'Bus and metro details will be added here only after they are checked against an official source.' })}</p>
      </section>

      <section id="sx-essentials" className="card fact" style={{ scrollMarginTop: 80 }}>
        <h2>{tx({ gu: 'A-to-Z પ્રવાસ જરૂરિયાતો', en: 'A-to-Z travel essentials' })}</h2>
        {suratEssentials.map((e) => (
          <details key={e.id} className="faq" open={e.id === 'monday'}>
            <summary>{tx(e.title)}</summary>
            <p>{tx(e.body)}</p>
          </details>
        ))}
      </section>
    </>
  );
}
