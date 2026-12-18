export const HUB_HOME_URL = 'https://bastelar.com/';
export const PRIVACY_POLICY_URL = 'https://bastelar.com/privacy/';
export const CONTACT_EMAIL = 'contacto@bastelar.com';

export const CANONICAL_ORIGIN = 'https://bastelar.com/uk/ukuctapercue';
export const CANONICAL_URL = `${CANONICAL_ORIGIN}/`;
export const CHILD_SITEMAP_URL = `${CANONICAL_URL}sitemap.xml`;

export interface RelatedToolItem {
  id: string;
  url: string;
  nameEn: string;
  descEn: string;
  nameEs: string;
  descEs: string;
  nameDe: string;
  descDe: string;
}

export const RELATED_TOOLS: RelatedToolItem[] = [
  {
    id: 'ukpayeslipcue',
    url: 'https://bastelar.com/uk/ukpayeslipcue/',
    nameEn: 'UK PAYE & Tax Band Guide',
    descEn:
      'Practical take-home pay breakdown comparing HMRC Income Tax, National Insurance, and Scottish bands for 2026/27.',
    nameEs: 'Guía PAYE y Tramos Fiscales UK',
    descEs:
      'Recorrido práctico de salario neto, Income Tax, National Insurance y tramos de Escocia para 2026/27.',
    nameDe: 'UK PAYE & Steuerklassen-Leitfaden',
    descDe:
      'Praktischer Überblick zu Nettolohn, Einkommensteuer, National Insurance und schottischen Stufen 2026/27.',
  },
  {
    id: 'ukchildcarecue',
    url: 'https://bastelar.com/uk/ukchildcarecue/',
    nameEn: 'UK Childcare Support Comparator',
    descEn:
      'Decision framework comparing 85% Universal Credit childcare support, funded hours, and Tax-Free Childcare.',
    nameEs: 'Comparador de Ayudas de Guardería UK',
    descEs:
      'Esquema de decisión para comparar el 85 % de childcare en Universal Credit, horas financiadas y Tax-Free Childcare.',
    nameDe: 'UK Kinderbetreuungs-Vergleich',
    descDe:
      'Entscheidungshilfe zum Vergleich von 85 % UC-Betreuungszuschuss, freien Stunden und Tax-Free Childcare.',
  },
  {
    id: 'ukpensioncue',
    url: 'https://bastelar.com/uk/ukpensioncue/',
    nameEn: 'UK Pension Offset & Relief Simulator',
    descEn:
      'Step-by-step simulator evaluating employee pension contributions, salary sacrifice, and net household impact.',
    nameEs: 'Simulador de Pensión y Alivio Fiscal UK',
    descEs:
      'Simulador paso a paso para evaluar aportaciones a pensión laboral, salary sacrifice e impacto neto en el hogar.',
    nameDe: 'UK Rentenbeitrags-Simulator',
    descDe:
      'Schritt-für-Schritt-Simulator für betriebliche Rentenbeiträge, Entgeltumwandlung und Netto-Auswirkung.',
  },
];
