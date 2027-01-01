import React from 'react';
import { ArrowRight } from 'lucide-react';
import cities from './data/network-cities.json';
import './network-section.css';

const CITY_LABEL_LINES = {
  'sao-goncalo': ['São', 'Gonçalo'],
  'duque-de-caxias': ['Duque de', 'Caxias'],
  'nova-iguacu': ['Nova', 'Iguaçu'],
  'sao-joao-de-meriti': ['São João', 'de Meriti'],
  'belford-roxo': ['Belford', 'Roxo'],
};

// Principais prestadores, na nomenclatura e ordem passadas pelo Marcelo (17/12/2026).
const PROVIDERS = [
  { name: 'Hospital Quali Ipanema', logo: '/assets/prestadores/quali-ipanema.svg' },
  { name: 'Policlínica de Botafogo', logo: '/assets/prestadores/policlinica-botafogo.svg' },
  { name: 'Hospital Americancor', logo: '/assets/prestadores/americancor.svg' },
  { name: 'Hospital Irajá', logo: '/assets/prestadores/hospital-iraja.svg' },
  { name: 'Hospital São Matheus', logo: '/assets/prestadores/sao-matheus.svg' },
  { name: 'Clinica Total Kids', logo: '/assets/prestadores/total-kids.svg' },
  { name: 'Hospital Prontonil', logo: '/assets/prestadores/prontonil.svg' },
  { name: 'Hospital Daniel Lipp', logo: '/assets/prestadores/daniel-lipp.svg' },
  { name: 'Casa de saúde Terezinha de Jesus', logo: '/assets/prestadores/terezinha-de-jesus.svg' },
  { name: 'Laboratório Eliel Figueiredo', logo: '/assets/prestadores/eliel-figueiredo.svg' },
  { name: 'Laboratório Riolabor', logo: '/assets/prestadores/riolabor.svg' },
  { name: 'Laboratório Dimagem', logo: '/assets/prestadores/dimagem.svg' },
];

export function NetworkSection() {
  return <section id="rede" className="nw-section" aria-labelledby="nw-title">
    <div className="nw-shell">
      <figure className="nw-rio-photo">
        <img src="/assets/rio-de-janeiro-hero.jpeg" width="1600" height="839" alt="Vista do Rio de Janeiro com o Pão de Açúcar" loading="lazy" decoding="async" />
        <figcaption>Rio de Janeiro</figcaption>
      </figure>
      <div className="nw-copy">
        <span className="nw-eyebrow">REDE</span>
        <h2 id="nw-title">Ampla rede credenciada pertinho de você</h2>
        <p className="nw-lead">Conheça os Hospitais, Clínicas e Laboratórios disponíveis por serviço, especialidade e município no Rio e Grande Rio</p>
        <ul className="nw-cities" aria-label="Municípios da rede credenciada">
          {cities.map(city => {
            const labelLines = CITY_LABEL_LINES[city.id] || [city.name];
            return <li key={city.id} className="nw-city">
              <figure>
                <img src={city.image} width={city.width} height={city.height} alt={city.alt} loading="lazy" decoding="async" style={{ objectPosition: city.objectPosition }} />
                <figcaption>{labelLines.map((line, lineIndex) => <React.Fragment key={line}>{lineIndex > 0 && ' '}<span>{line}</span></React.Fragment>)}</figcaption>
              </figure>
            </li>;
          })}
        </ul>
        <h3 className="nw-providers-title">Principais prestadores da rede</h3>
        <ul className="nw-providers" aria-label="Principais prestadores credenciados">
          {PROVIDERS.map(provider => (
            <li key={provider.name} className="nw-provider">
              <figure>
                <span className="nw-provider-logo">
                  <img src={provider.logo} alt={`Logomarca ${provider.name}`} loading="lazy" decoding="async" />
                </span>
                <figcaption>{provider.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <a href="/rede-credenciada" className="nw-cta">
          Conheça nossa rede <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
        </a>
        <details className="nw-credits">
          <summary>Créditos das fotos dos municípios</summary>
          <p>Fotografias redimensionadas e recortadas para exibição.</p>
          <ul>{cities.map(city => <li key={city.id}>
            <a href={city.photograph.source} target="_blank" rel="noopener noreferrer">{city.name}: {city.photograph.author}</a>
            {' · '}<a href={city.photograph.licenseUrl} target="_blank" rel="noopener noreferrer">{city.photograph.license}</a>
          </li>)}</ul>
        </details>
      </div>
    </div>
  </section>;
}
