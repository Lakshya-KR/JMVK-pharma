// Search-facing copy and structured data for product pages, built only from
// the catalogue data in lib/products.js. Nothing here may add a medical claim
// that is not printed on the brochure.
import {
  CATALOGUE_UPDATED, CATEGORIES, COMPANY, PRODUCTS, categoryById, compositionText,
  imageFor, ingredientIndex, productBySlug,
} from './products';
import { SITE_NAME, abs, breadcrumbLd, clip } from './site';

export const IMAGE_SIZE = { width: 1182, height: 756 };

const FORM_WORDS = /\s+(Tablets?|Capsules?|Syrup|Suspension|Drops|Respules|Ointment|Nasal Spray|Oral Solution)$/i;
const strip = (s) => s.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
const hasStrength = (s) => s && s !== '—' && s !== 'As per label';
const isCode = (t) => /\d/.test(t) || (t.length <= 3 && t === t.toUpperCase());

export const listJoin = (items) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;

/** Brand without bracketed descriptors or trailing form word: "Vintocal (Calcium + D3)" -> "Vintocal". */
export const brandName = (p) => strip(p.name).replace(FORM_WORDS, '');

/**
 * Spellings people type for the same brand: "Vinticlav-625" -> ["Vinticlav 625", "Vinticlav625"].
 * Only separators in front of a code-like token (digits, or a short upper-case suffix such as CV, XT, D3)
 * are varied, so ordinary words are never glued together.
 */
export function nameVariants(p) {
  const base = brandName(p);
  // Keep a stripped form word ("Ferovint-XT Suspension") so variants never point at a sibling product.
  const suffix = (FORM_WORDS.exec(strip(p.name)) || [''])[0];
  const parts = base.split(/([\s-]+)/);
  const seps = [];
  for (let i = 1; i < parts.length; i += 2) if (isCode(parts[i + 1] || '')) seps.push(i);
  if (base.endsWith('+')) return [`${base.slice(0, -1)} Plus${suffix}`];
  if (!seps.length) return [];
  const out = new Set();
  for (const sep of [' ', '-', '']) {
    const copy = [...parts];
    seps.forEach((i) => { copy[i] = sep; });
    out.add(copy.join('') + suffix);
  }
  const own = [p.name.toLowerCase(), base.toLowerCase()];
  return [...out].filter((v) => !own.includes(v.toLowerCase()));
}

const FORM_PHRASE = {
  Tablet: 'a tablet',
  Capsule: 'a capsule',
  Syrup: 'an oral syrup',
  Suspension: 'an oral suspension',
  'Dry Syrup': 'a dry syrup (powder for oral suspension)',
  'Oral Drops': 'an oral drops preparation',
  'Oral Solution': 'an oral solution',
  Respules: 'a respule (inhalation solution for nebulisation)',
  'Nasal Spray': 'a nasal spray',
  Ointment: 'a topical ointment',
};

const ROUTE = { Respules: 'Inhalation', 'Nasal Spray': 'Nasal', Ointment: 'Topical' };

const sentenceCase = (s) => (/^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);

/** "Amoxycillin 500 mg, Potassium Clavulanate 125 mg and Lactic Acid Bacillus 60 million spores" */
export const ingredientsWithStrength = (p) =>
  listJoin(p.composition.map((c) => (hasStrength(c.strength) ? `${c.ingredient} ${c.strength}` : c.ingredient)));

const allStrengthsKnown = (p) => p.composition.every((c) => hasStrength(c.strength) || c.strength === '—');

/** "Each tablet contains" -> "per tablet"; "Composition" -> "" */
const perPhrase = (p) => {
  const m = /^Each (.+?) contains$/i.exec(p.per || '');
  return m ? `per ${m[1]}` : '';
};

export const usesText = (p) => listJoin(p.indications.map(sentenceCase));

/** One factual sentence pair, used at the top of the product page and as the first FAQ answer. */
export function productSummary(p) {
  const variants = nameVariants(p);
  const also = variants.length ? ` (also written ${variants[0]})` : '';
  const per = perPhrase(p);
  const contents = allStrengthsKnown(p)
    ? `${ingredientsWithStrength(p)}${per ? ` ${per}` : ''}`
    : `${listJoin(p.composition.map((c) => c.ingredient))} (strengths as printed on the label)`;
  const kind = p.nutraceutical ? 'nutritional supplement' : null;
  const form = FORM_PHRASE[p.form] || `a ${p.form.toLowerCase()}`;
  const first = `${p.name}${also} is ${kind ? `a ${p.form.toLowerCase()} ${kind}` : form} containing ${contents}, marketed by ${p.marketedBy}.`;
  return p.indications.length ? `${first} It is used in ${usesText(p)}.` : first;
}

/** Name with dosage form unless the name already says it: "Vinticlav-625 Tablet", "JM-D3 Drops". */
export const nameWithForm = (p) =>
  (p.name.toLowerCase().includes(p.form.split(' ').pop().toLowerCase().replace(/s$/, '')) ? p.name : `${p.name} ${p.form}`);

/** <title>, e.g. "Vinticlav-625 Tablet: Uses, Composition & Dosage". */
export function productTitle(p) {
  const full = nameWithForm(p);
  for (const t of [`${full}: Uses, Composition & Dosage`, `${full}: Uses & Composition`, `${full} Composition`]) {
    if (t.length <= 62) return t;
  }
  return full;
}

/** Meta description: leads with the composition, then uses and pack, at most 155 characters. */
export function productDescription(p) {
  const comp = p.composition
    .map((c) => `${strip(c.ingredient)}${hasStrength(c.strength) ? ` ${c.strength.replace(/\s*\(.*?\)/g, '')}` : ''}`)
    .join(' + ');
  const MAX = 155;
  let out = `${p.name} composition: ${comp}.`;
  if (out.length > MAX) return clip(out, MAX);
  // Add as many uses as fit, whole items only, then pack and marketer if room remains.
  const uses = p.indications.map(sentenceCase);
  for (let n = uses.length; n > 0; n -= 1) {
    const s = `${out} Uses: ${uses.slice(0, n).join(', ')}${n < uses.length ? ' and more' : ''}.`;
    if (s.length <= MAX) { out = s; break; }
  }
  for (const extra of [p.pack && `Pack: ${p.pack}.`, `By ${p.marketedBy}.`]) {
    if (extra && `${out} ${extra}`.length <= MAX) out = `${out} ${extra}`;
  }
  return out;
}

/** Products that share at least one molecule with p, grouped by molecule. */
export function sameMolecule(p) {
  return ingredientIndex
    .filter((i) => i.products.includes(p.slug))
    .map((i) => ({ ...i, others: i.products.filter((s) => s !== p.slug).map((s) => productBySlug[s]) }));
}

const partnerAddress = (p) => (p.marketedBy === COMPANY.partner ? `, ${COMPANY.partnerAddress}` : '');

/**
 * FAQ built from catalogue fields only. Answers are arrays of text segments;
 * a segment may carry an href for the visible page. Plain text (for JSON-LD)
 * is the segments joined, so the visible FAQ and FAQPage markup always match.
 */
export function productFaq(p) {
  const name = p.name;
  const spoken = nameVariants(p)[0] || name;
  const faq = [];

  faq.push({ q: `What is ${name}?`, a: [productSummary(p)] });

  const compAnswer = allStrengthsKnown(p)
    ? `${/^Each/i.test(p.per || '') ? `${p.per.replace(/ contains$/i, '')} of ${name} contains` : `${name} contains`} ${ingredientsWithStrength(p)}.`
    : `${name} contains ${listJoin(p.composition.map((c) => c.ingredient))}. The exact strength of each ingredient is printed on the product label.`;
  faq.push({ q: `What is the composition of ${spoken}?`, a: [compAnswer] });

  if (p.indications.length) {
    faq.push({ q: `What is ${name} used for?`, a: [`As printed on the product brochure, ${name} is indicated in ${usesText(p)}.`] });
  }

  const dose = p.dosage
    ? `The brochure dosage for ${name} is ${p.dosage}. Take it exactly as prescribed by your doctor.`
    : `Use ${name} only as prescribed by a registered medical practitioner and as directed on the package insert.`;
  faq.push({ q: `What is the dosage of ${name} and how is it used?`, a: [`${dose}${p.usage ? ` ${p.usage.replace(/\s*·\s*/g, ', ')}.` : ''}`] });

  if (p.pack) {
    faq.push({ q: `What is the pack size of ${name}?`, a: [`${name} is available as ${p.pack}${p.flavour ? `, in ${p.flavour.toLowerCase()} flavour` : ''}.`] });
  }

  faq.push({
    q: `Who manufactures or markets ${name}?`,
    a: [`${name} is marketed by ${p.marketedBy}${partnerAddress(p)}. Trade enquiries: ${COMPANY.legalName}, ${COMPANY.hqAddress.locality}, ${COMPANY.phones[0]}.`],
  });

  const shared = sameMolecule(p).filter((m) => m.others.length);
  if (shared.length) {
    const a = [];
    shared.forEach((m, i) => {
      a.push(`${i ? '; ' : ''}${m.name}: `);
      m.others.forEach((o, j) => {
        if (j) a.push(', ');
        a.push({ text: o.name, href: `/products/${o.slug}` });
      });
    });
    a.push('.');
    faq.push({ q: `Which other ${SITE_NAME} products contain the same ingredients as ${name}?`, a });
  }
  return faq;
}

export const segmentText = (seg) => (typeof seg === 'string' ? seg : seg.text);
export const answerText = (a) => a.map(segmentText).join('');

// ---- Reviews: only real entries from lib/products.js ----------------------
export function ratingSummary(p) {
  const list = (p.reviews || []).filter((r) => r && r.rating >= 1 && r.rating <= 5 && r.author);
  if (!list.length) return null;
  const value = Math.round((list.reduce((n, r) => n + r.rating, 0) / list.length) * 10) / 10;
  return { value, count: list.length, list };
}

// ---- JSON-LD -----------------------------------------------------------------
const STRENGTH = /^([\d.,]+)\s*(mg|mcg|µg|g|ml|IU|%\s*w\/[vw])$/i;

function drugStrength(p, c) {
  const node = { '@type': 'DrugStrength', activeIngredient: strip(c.ingredient), description: p.per };
  const m = STRENGTH.exec(c.strength.trim());
  if (m) return { ...node, strengthValue: Number(m[1].replace(/,/g, '')), strengthUnit: m[2].replace(/\s+/g, ' ') };
  return { ...node, name: `${c.ingredient} ${c.strength}` };
}

export function productLd(p, crumbs) {
  const url = abs(`/products/${p.slug}`);
  const image = { '@type': 'ImageObject', url: abs(imageFor(p)), ...IMAGE_SIZE, caption: `${p.name} ${p.form}: ${p.generic}` };
  const cat = categoryById[p.category];
  const molecules = sameMolecule(p);
  const rating = ratingSummary(p);
  const faq = productFaq(p);

  const manufacturer = p.marketedBy === COMPANY.partner
    ? { '@type': 'Organization', name: p.marketedBy, address: { '@type': 'PostalAddress', streetAddress: 'Plot-14, Sector-11, IIE SIDCUL', addressLocality: 'Haridwar', addressRegion: 'Uttarakhand', addressCountry: 'IN' } }
    : { '@type': 'Organization', name: p.marketedBy };

  const drug = {
    '@type': 'Drug',
    '@id': `${url}#drug`,
    name: p.name,
    alternateName: [...new Set([...nameVariants(p), nameWithForm(p)].filter((n) => n && n !== p.name))],
    proprietaryName: brandName(p),
    nonProprietaryName: compositionText(p),
    isProprietary: true,
    description: productSummary(p),
    url,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    image,
    dosageForm: p.form,
    administrationRoute: ROUTE[p.form] || 'Oral',
    activeIngredient: p.composition.map((c) => strip(c.ingredient)),
    ...(p.composition.some((c) => hasStrength(c.strength)) ? { availableStrength: p.composition.filter((c) => hasStrength(c.strength)).map((c) => drugStrength(p, c)) } : {}),
    prescriptionStatus: p.nutraceutical ? 'OTC' : 'PrescriptionOnly',
    manufacturer,
    brand: { '@type': 'Brand', name: brandName(p) },
    category: cat.name,
    ...(p.dosage ? { doseSchedule: { '@type': 'DoseSchedule', frequency: p.dosage } } : {}),
    ...(rating ? {
      aggregateRating: { '@type': 'AggregateRating', ratingValue: rating.value, reviewCount: rating.count, bestRating: 5, worstRating: 1 },
      review: rating.list.map((r) => ({
        '@type': 'Review',
        author: { '@type': 'Person', name: r.author },
        reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5, worstRating: 1 },
        ...(r.body ? { reviewBody: r.body } : {}),
        ...(r.date ? { datePublished: r.date } : {}),
      })),
    } : {}),
  };

  const page = {
    '@type': 'MedicalWebPage',
    '@id': `${url}#webpage`,
    url,
    name: productTitle(p),
    description: productDescription(p),
    inLanguage: 'en-IN',
    isPartOf: { '@id': abs('/#website') },
    publisher: { '@id': abs('/#organization') },
    about: { '@id': `${url}#drug` },
    mainEntity: { '@id': `${url}#drug` },
    breadcrumb: { '@id': `${url}#breadcrumb` },
    primaryImageOfPage: image,
    lastReviewed: CATALOGUE_UPDATED,
    dateModified: CATALOGUE_UPDATED,
    audience: [
      { '@type': 'MedicalAudience', audienceType: 'Clinician' },
      { '@type': 'MedicalAudience', audienceType: 'Patient' },
    ],
    relatedLink: [abs(`/therapy/${cat.id}`), ...molecules.map((m) => abs(`/compositions/${m.slug}`))],
  };

  const faqPage = {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    url,
    isPartOf: { '@id': abs('/#website') },
    about: { '@id': `${url}#drug` },
    mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: answerText(a) } })),
  };

  return [page, drug, { ...breadcrumbLd(crumbs), '@id': `${url}#breadcrumb` }, faqPage];
}

// ---- llms.txt ------------------------------------------------------------
export function llmsText({ full = false } = {}) {
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${COMPANY.legalName} (New Delhi, India) publishes the product catalogue of ${PRODUCTS.length} pharmaceutical and nutraceutical brands marketed with ${COMPANY.partner}. Each product page lists the exact composition (ingredients and strength per unit), uses (indications), dosage form, pack size and marketer, transcribed from the approved product brochure.`,
    '',
    `Catalogue last checked: ${CATALOGUE_UPDATED}. Information is for registered medical practitioners; patients should consult a doctor before using any medicine.`,
    '',
    `Contact: ${COMPANY.email}, ${COMPANY.phones.join(', ')}.`,
    '',
  ];
  for (const cat of CATEGORIES) {
    const list = PRODUCTS.filter((p) => p.category === cat.id);
    if (!list.length) continue;
    lines.push(`## ${cat.name}`, '');
    for (const p of list) {
      const url = abs(`/products/${p.slug}`);
      if (!full) {
        lines.push(`- [${nameWithForm(p)}](${url}): ${ingredientsWithStrength(p)}${allStrengthsKnown(p) ? (perPhrase(p) ? ` ${perPhrase(p)}` : '') : ' (strengths as per label)'}.${p.indications.length ? ` Uses: ${usesText(p)}.` : ''}`);
        continue;
      }
      lines.push(`### ${nameWithForm(p)}`, '', `URL: ${url}`, '');
      for (const { q, a } of productFaq(p)) lines.push(`**${q}**`, answerText(a), '');
      if (p.highlights.length) lines.push(`Brochure highlights: ${p.highlights.join('; ')}.`, '');
    }
    lines.push('');
  }
  lines.push('## Other pages', '',
    `- [All products](${abs('/products')})`,
    `- [Salt / molecule index](${abs('/compositions')})`,
    `- [Product brochure](${abs('/brochure')})`,
    `- [About](${abs('/about')})`,
    `- [Contact](${abs('/contact')})`,
    ...(full ? [] : [`- [Full product details for language models](${abs('/llms-full.txt')})`]),
    '');
  return lines.join('\n');
}
