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
  { name: 'Hospital Quali Ipanema', logo: 'https://qualiipanema.com.br/wp-content/uploads/2025/12/logo-hospital-quali-ipanema.png' },
  { name: 'Policlínica de Botafogo', logo: 'https://www.policlinicadebotafogo.com.br/wp-content/uploads/2021/09/logo-policlinica-de-botafogo.png' },
  { name: 'Hospital Americancor', logo: 'https://americancorhospital.com.br/media/hospital-americancor-logo.webp' },
  { name: 'Hospital Irajá', logo: 'https://hospitaliraja.com.br/wp-content/uploads/logo-hospital-iraja.png' },
  { name: 'Hospital São Matheus', logo: 'https://hospitalsaomatheus.com.br/imagens/comum/logo-hsm.png' },
  { name: 'Clinica Total Kids', logo: 'https://www.clinicatotalkids.com.br/wp-content/uploads/2025/01/Logo-ClinicaTotalKids.webp' },
  { name: 'Hospital Prontonil', logo: 'https://prontonil.com.br/site/wp-content/uploads/2021/07/marca_prontonil.png' },
  { name: 'Hospital Daniel Lipp', logo: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop/YKb82ONXLbtWgjbr/daniel-lipp-mePg0pg2j4c6KeyD.png' },
  { name: 'Casa de saúde Terezinha de Jesus', logo: 'https://www.csmtj.com.br/wp-content/uploads/2026/03/Logo-CSMTJ.webp' },
  { name: 'Laboratório Eliel Figueiredo', logo: 'https://www.elielfigueiredo.com.br/wp-content/uploads/2023/06/logo-Eliel.png' },
  { name: 'Laboratório Riolabor', logo: 'https://riolabor.com.br/img/logo2.png' },
  { name: 'Laboratório Dimagem', logo: 'https://static.wixstatic.com/media/6065d8_3335842a037f4ea2992af3a14d8429f2~mv2.png' },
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
