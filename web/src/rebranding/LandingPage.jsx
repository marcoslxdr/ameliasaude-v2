import React, { useState } from 'react';
import { StackedCards } from './StackedCards.jsx';
import { ArrowRight, ArrowUpRight, Building2, Check, MapPin, ShieldCheck, Users, Wallet, Zap } from 'lucide-react';
import { MUNICIPALITIES, NETWORK_HIGHLIGHTS, DUE_DAYS } from './landing-materials';
import { LandingQuoteForm } from './LandingQuoteForm.jsx';
import './landing.css';

const landingPlans = [
  {
    id: 'empresarial', badge: 'Carioca 10 · Coletivo empresarial', title: 'Cuide de quem faz sua empresa acontecer.',
    body: 'O Carioca 10 PME é uma opção coletiva empresarial. Conte sobre sua empresa e conheça as regras do produto na cotação.', image: 'empresarial.jpg', href: '/planos/empresarial', Icon: Building2,
    bullets: ['Consulte as condições para sua empresa', 'Vínculo com a pessoa jurídica a comprovar', 'Quarto coletivo e abrangência regional'],
    note: 'Elegibilidade, documentação e condições comerciais precisam ser conferidas antes da proposta formal.',
    cta: 'Cotar para minha empresa',
  },
  {
    id: 'adesao', badge: 'Carioca 10 · Coletivo por adesão', title: 'Cuidado para você e sua família, por adesão.',
    body: 'O plano por adesão pode atender profissionais elegíveis, conforme vínculo e documentação. Consulte as opções disponíveis.', image: 'adesao.jpg', href: '/planos/adesao', Icon: Users,
    bullets: ['Opção com coparticipação em terapias', 'Opção sem coparticipação', 'Cotação conforme faixa etária'],
    note: 'A cotação depende da confirmação das condições comerciais e da elegibilidade. A lista de profissões/entidades e as condições finais precisam ser confirmadas.',
    cta: 'Cotar um plano por adesão',
  },
];
const landingBenefits = [
  { title: 'Cuidado para sua rotina', body: 'Conheça as coberturas do produto e confira suas condições antes de contratar.', image: 'ampla-cobertura.jpeg', Icon: ShieldCheck },
  { title: 'Cotação para seu perfil', body: 'Quantidade de pessoas, idades e elegibilidade orientam sua proposta.', image: 'precos.jpg', Icon: Wallet },
  { title: 'Solicite sua cotação', body: 'Conheça o plano e solicite sua cotação.', image: 'doctor-patient-consultation.jpg', Icon: Zap },
];
const digitalBenefits = [
  ['Pronto atendimento digital 24h', 'Consulte as condições de utilização.'],
  ['Especialidades com agendamento', 'Consulte as especialidades disponíveis e as condições de atendimento.'],
  ['Cuidado com informação clara', 'Cobertura, rede e condições devem ser conferidas antes da contratação.'],
];
const questions = [
  { question: '01. O que o plano cobre?', answer: 'O Carioca 10 apresenta cobertura ambulatorial e hospitalar com obstetrícia: consultas, exames e internações conforme as condições do produto. O plano também apresenta pronto atendimento digital 24h; isso não significa pronto-socorro hospitalar 24h em toda a rede. Procedimentos, exclusões e limites devem ser conferidos antes de contratar.' },
  { question: '02. Qual é a acomodação?', answer: 'O Carioca 10 apresenta acomodação em quarto coletivo. Confira as condições na proposta.' },
  { question: '03. Qual é a abrangência geográfica?', answer: `A tabela da modalidade por adesão apresenta estes municípios: ${MUNICIPALITIES.join(', ')}. A lista não garante qualquer serviço em toda a região. A abrangência e os serviços dependem do produto e do contrato; confirme as condições na proposta.` },
  { question: '04. Como consultar hospitais e laboratórios?', answer: 'Veja os destaques nesta página e consulte a rede completa por plano, serviço e município. A rede pode variar por produto; prestadores, procedimentos e disponibilidade devem ser conferidos para o produto da sua proposta.', link: '/rede-credenciada', linkLabel: 'Consultar rede credenciada' },
  { question: '05. Como funcionam as carências?', answer: 'Os prazos variam conforme o procedimento e as condições de contratação. Confira as carências e o eventual aproveitamento de plano anterior na sua proposta.' },
  { question: '06. Posso escolher o vencimento?', answer: `A tabela apresenta os dias ${DUE_DAYS.map(day => String(day).padStart(2, '0')).join(', ')}, com vigência e vencimento no mesmo dia indicado. A escolha não confirma implantação, primeiro pagamento ou alteração contratual.` },
  { question: '07. Quando começa a vigência?', answer: 'A entrevista médica é obrigatória antes da vigência. A data de início depende da conclusão do processo de contratação e deve ser confirmada na proposta.' },
];

function LandingLink({ href, navigate, children, ...props }) {
  return <a href={href} {...props} onClick={event => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0 && !props.target && href.startsWith('/')) {
      event.preventDefault(); navigate(href);
    }
  }}>{children}</a>;
}
function LandingQuoteButton({ children = 'Solicitar cotação', requestQuote, intent, className = '' }) {
  return <button type="button" className={`lp-button ${className}`} onClick={() => requestQuote(intent)}>{children}<ArrowUpRight size={18} strokeWidth={1.4} aria-hidden="true" /></button>;
}
function LandingChecks({ items }) {
  return <ul className="lp-checks">{items.map(item => <li key={item}><Check size={17} strokeWidth={1.5} aria-hidden="true" /><span>{item}</span></li>)}</ul>;
}

export function LandingPage({ navigate, openQuote }) {
  const [intent, setIntent] = useState(''), [quoteEpoch, setQuoteEpoch] = useState(0);
  function requestQuote(requestedIntent) {
    if (requestedIntent) { setIntent(requestedIntent); setQuoteEpoch(epoch => epoch + 1); }
    openQuote();
  }
  return <div className="landing-page">
    <section className="lp-shell lp-hero-panel" aria-labelledby="lp-hero-title">
      <div className="lp-hero-intro">
        <div className="lp-hero-copy">
          <span className="lp-eyebrow"><MapPin size={14} strokeWidth={1.5} aria-hidden="true" /> Rio de Janeiro e Grande Rio</span>
          <h1 id="lp-hero-title">Seu plano de saúde no Rio e Grande Rio.</h1>
          <p>Planos empresariais ou coletivos por adesão, com cuidado humanizado, rede local e atendimento digital.</p>
          <ul className="lp-hero-eligibility"><li><Building2 size={18} strokeWidth={1.4} aria-hidden="true" /><span><strong>Empresa:</strong> informe o CNPJ e quem deseja incluir.</span></li><li><Users size={18} strokeWidth={1.4} aria-hidden="true" /><span><strong>Você / família:</strong> conheça as opções e confirme sua elegibilidade.</span></li></ul>
          <LandingQuoteButton requestQuote={requestQuote} />
          <LandingLink href="/landing#lp-planos" navigate={navigate} className="lp-text-link lp-hero-secondary">Ver modalidades<ArrowRight size={16} strokeWidth={1.4} aria-hidden="true" /></LandingLink>
        </div>
        <div className="lp-hero-photo"><img src="/assets/plan-adesao-hero.webp" width="1000" height="1500" alt="Família reunida" fetchPriority="high" /><span className="lp-photo-caption">Planos feitos para cuidar de você de verdade.</span></div>
      </div>
      <aside id="lp-cotacao" className="lp-hero-form" aria-label="Iniciar cotação"><LandingQuoteForm key={quoteEpoch} intent={intent} onIntentChange={setIntent} /></aside>
    </section>

    <div className="lp-shell lp-brand-strip" aria-label="Amélia Saúde"><img className="lp-brand-logo" src="/assets/logo-amelia-site.png" width="132" height="54" alt="Amélia Saúde" /><div className="lp-strip-benefits">{landingBenefits.map(({ title, Icon }) => <span key={title}><Icon size={20} strokeWidth={1.3} aria-hidden="true" />{title}</span>)}</div><img className="lp-strip-ans" src="/assets/faixa-registro-ans.png" width="210" height="62" alt="Agência Nacional de Saúde Suplementar" loading="lazy" /></div>

    <section id="lp-planos" className="lp-shell lp-plans-section" aria-labelledby="lp-planos-title">
      <div className="lp-section-heading"><span className="lp-eyebrow">Dois caminhos para contratar</span><h2 id="lp-planos-title">Qual plano faz sentido para você?</h2><p>Conheça as opções empresariais e por adesão. Interesse pessoal e modalidade de contratação são escolhas diferentes.</p></div>
      <div className="lp-plan-grid">{landingPlans.map(({ id, badge, title, body, image, Icon, bullets, note, cta }) => <article className="lp-plan-card" key={id}>
        <div className="lp-plan-photo"><img src={`/assets/${image}`} alt={id === 'empresarial' ? 'Equipe em uma reunião de trabalho' : 'Profissionais em uma reunião'} width="1000" height="700" loading="lazy" /></div>
        <div className="lp-plan-card-copy"><span className="lp-plan-badge"><Icon size={19} strokeWidth={1.4} aria-hidden="true" />{badge}</span><h3>{title}</h3><p>{body}</p><LandingChecks items={bullets} /><p className="lp-plan-note">{note}</p><LandingQuoteButton requestQuote={requestQuote} intent={id}>{cta}</LandingQuoteButton></div>
      </article>)}</div>
    </section>

    <section id="lp-rede" className="lp-shell lp-coverage-band" aria-labelledby="lp-rede-title"><div><span className="lp-eyebrow">Abrangência regional</span><h2 id="lp-rede-title">O cuidado começa perto de você.</h2><p>A tabela da modalidade por adesão apresenta os municípios abaixo. A abrangência e os serviços dependem do produto e do contrato; confirme as condições antes de contratar.</p><ul className="lp-city-list" aria-label="Municípios indicados na tabela por adesão">{MUNICIPALITIES.map(city => <li key={city}>{city}</li>)}</ul></div><div id="lp-hospitais" className="lp-network-guide"><span className="lp-eyebrow">Hospitais e laboratórios</span><h3>Consulte a rede do seu produto.</h3><p>Busque por plano, serviço, especialidade e município. Antes de contratar, confirme os prestadores e a disponibilidade para a sua proposta.</p><LandingLink href="/rede-credenciada" navigate={navigate} className="lp-text-link">Abrir guia da rede credenciada<ArrowUpRight size={17} aria-hidden="true" /></LandingLink></div></section>
    <section className="lp-shell lp-received-network" aria-labelledby="lp-received-network-title"><div className="lp-section-heading"><span className="lp-eyebrow">Destaques da rede</span><h2 id="lp-received-network-title">Conheça a rede apresentada.</h2><p>A lista não substitui a consulta completa por produto, unidade e serviço.</p></div><div className="lp-network-groups">{NETWORK_HIGHLIGHTS.map(group => <details key={group.region}><summary>{group.region}<span aria-hidden="true">+</span></summary><ul>{group.names.map(name => <li key={name}>{name}</li>)}</ul></details>)}</div><p className="lp-source-note">Os grupos não indicam o município exato de cada estabelecimento.</p></section>
    <div className="lp-shell lp-network-cta"><p>Quer ajuda para entender a rede e a abrangência?</p><LandingQuoteButton requestQuote={requestQuote} /></div>

    <section className="lp-shell lp-dark-panel" aria-labelledby="lp-telemedicine-title"><div className="lp-telemedicine-copy"><span className="lp-eyebrow">Telemedicina</span><h2 id="lp-telemedicine-title">Cuidado também <span>onde você estiver.</span></h2><p>O plano apresenta pronto atendimento digital 24h e telemedicina com especialidades agendadas. Confira as condições de utilização do seu produto.</p><LandingQuoteButton requestQuote={requestQuote} className="lp-button-white" /></div><div className="lp-telemedicine-photo"><img src="/assets/telemedicina-1.webp" alt="Consulta de telemedicina" width="1536" height="2752" loading="lazy" /><span className="lp-telemedicine-chip lp-chip-top">Atendimento digital</span><span className="lp-telemedicine-chip lp-chip-bottom">Consulte a disponibilidade</span></div><ul className="lp-digital-benefits">{digitalBenefits.map(([title, body]) => <li key={title}><Check size={19} strokeWidth={1.4} aria-hidden="true" /><div><h3>{title}</h3><p>{body}</p></div></li>)}</ul></section>

    <section id="lp-duvidas" className="lp-shell lp-faq-section" aria-labelledby="lp-duvidas-title"><div><span className="lp-eyebrow">Antes de escolher</span><h2 id="lp-duvidas-title">Suas dúvidas, com clareza.</h2><p>Sete pontos para conhecer o plano e tomar sua decisão com clareza.</p><LandingQuoteButton requestQuote={requestQuote} /></div><div className="lp-faq-list">{questions.map(({ question, answer, link, linkLabel }) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}{link && <><br /><LandingLink href={link} navigate={navigate} className="lp-text-link">{linkLabel}<ArrowRight size={15} aria-hidden="true" /></LandingLink></>}</p></details>)}</div></section>

    <section id="lp-beneficios" className="lp-benefits-section stacked-benefits-landing" aria-labelledby="lp-beneficios-title"><div className="lp-shell"><div className="lp-section-heading"><span className="lp-eyebrow">O jeito Amélia de cuidar</span><h2 id="lp-beneficios-title">Cuidado que acompanha sua rotina.</h2></div><StackedCards items={landingBenefits} headingLevel="h3" /></div></section>

    <section className="lp-shell lp-final-panel" aria-labelledby="lp-final-title"><div className="lp-final-heading"><span className="lp-eyebrow">Seu próximo passo</span><h2 id="lp-final-title">Vamos encontrar o plano para o seu perfil?</h2><p>Conte para quem é o plano e solicite sua cotação. A entrevista médica é obrigatória antes da vigência.</p></div><ol className="lp-quote-steps">{['Conte quem precisa do plano', 'Informe os dados solicitados', 'Solicite sua cotação'].map((title, i) => <li key={title}><span className="lp-step-number">0{i + 1}</span><h3>{title}</h3></li>)}</ol><div className="lp-final-actions"><LandingQuoteButton requestQuote={requestQuote} /><LandingLink href="/landing#lp-planos" navigate={navigate} className="lp-text-link">Rever modalidades<ArrowRight size={18} strokeWidth={1.4} aria-hidden="true" /></LandingLink></div></section>
  </div>;
}
