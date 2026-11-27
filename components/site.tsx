"use client";

import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ArrowRight, ArrowUpRight, BarChart3, Code2, Layers3, Menu, Monitor, Rocket, ShieldCheck, Target, Zap, MessageCircle, X } from "lucide-react";

const services = [
  [Monitor, "Sites Profissionais", "Presença digital forte, moderna e que gera resultados."],
  [Layers3, "Landing Pages", "Páginas de alta conversão para suas campanhas."],
  [Code2, "Sistemas Web", "Soluções personalizadas para o seu negócio."],
  [Zap, "MicroSaaS", "Produtos digitais prontos para escalar."]
] as const;
const benefits = [
  [Rocket, "Mais Visibilidade", "Sua marca em destaque."],
  [BarChart3, "Mais Vendas", "Páginas que convertem."],
  [ShieldCheck, "Mais Eficiência", "Tecnologia que simplifica."],
  [Target, "Resultados Reais", "Soluções que geram crescimento."]
] as const;
const projects = [
  ["Gym Spotter", "Gestão para academias", "GYM", "gym"],
  ["Fátima Doces", "Delivery de doces e salgados", "FÁTIMA", "sweets"],
  ["Fortunato Store", "Loja de moda e estilo", "FORTUNATO", "fashion"]
] as const;

export default function Site() {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (!reduceMotion) {
        gsap.from(".hero-copy > *", { y: 28, opacity: 0, duration: 0.9, stagger: 0.13, ease: "power3.out" });
        gsap.from(".orb-scene", { scale: 0.82, opacity: 0, duration: 1.25, delay: 0.2, ease: "power3.out" });
        gsap.to(".orb-shine", { x: 28, y: -18, opacity: 0.85, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".orb-aura", { scale: 1.12, opacity: 0.65, duration: 3.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
      }
    });
    const revealNodes = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    if (reduceMotion) gsap.set(revealNodes, { opacity: 1, y: 0 });
    else {
      gsap.set(revealNodes, { opacity: 0, y: 28 });
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(entry.target, { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" });
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14 });
      const orbScene = document.querySelector<HTMLElement>(".orb-scene");
      const orb = document.querySelector<HTMLElement>(".orb");
      const moveX = gsap.quickTo(orb ?? document.body, "rotationY", { duration: 0.6, ease: "power3.out" });
      const moveY = gsap.quickTo(orb ?? document.body, "rotationX", { duration: 0.6, ease: "power3.out" });
      const onPointer = (event: PointerEvent) => {
        if (event.pointerType === "touch" || !orbScene) return;
        const rect = orbScene.getBoundingClientRect();
        moveX(-15 + ((event.clientX - rect.left) / rect.width - 0.5) * 18);
        moveY(7 - ((event.clientY - rect.top) / rect.height - 0.5) * 12);
      };
      const resetOrb = () => { moveX(-15); moveY(7); };
      revealNodes.forEach((node) => observer.observe(node));
      orbScene?.addEventListener("pointermove", onPointer);
      orbScene?.addEventListener("pointerleave", resetOrb);
      return () => {
        observer.disconnect();
        orbScene?.removeEventListener("pointermove", onPointer);
        orbScene?.removeEventListener("pointerleave", resetOrb);
        ctx.revert();
      };
    }
    return () => ctx.revert();
  }, []);
  const [status, setStatus] = useState("");
  const [form, setForm] = useState({name:"",email:"",phone:"",type:"Site profissional",message:""});
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5545998379377";
  const contact = whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g,"")}` : "#contato";
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!whatsapp) { setStatus("Formulário validado. Configure NEXT_PUBLIC_WHATSAPP_NUMBER para ativar o envio."); return; }
    const msg = `Olá! Quero um orçamento VERB SITES. Nome: ${form.name}; E-mail: ${form.email}; WhatsApp: ${form.phone}; Projeto: ${form.type}; Mensagem: ${form.message}`;
    window.open(`${contact}?text=${encodeURIComponent(msg)}`,"_blank","noopener,noreferrer");
    setStatus("Solicitação preparada para envio pelo WhatsApp.");
  }
  return <main>
    <header className="topbar"><a className="brand" href="#inicio"><span className="brand-mark">V</span><b>VERB <i>SITES</i></b></a>
      <button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Abrir menu">{menu?<X/>:<Menu/>}</button>
      <nav className={menu?"nav open":"nav"}>{[["Início","#inicio"],["Serviços","#servicos"],["Projetos","#projetos"],["Planos","#planos"],["Contato","#contato"]].map(([t,h])=><a key={t} href={h} onClick={()=>setMenu(false)}>{t}</a>)}</nav>
      <a className="nav-cta" href={contact}><MessageCircle size={16}/> Fale conosco</a>
    </header>
    <section className="hero" id="inicio"><div className="architecture"/><div className="hero-inner">
      <div className="hero-copy"><span className="eyebrow"><Zap size={14}/> SOLUÇÕES DIGITAIS PARA O SEU NEGÓCIO</span>
        <h1>Seu negócio no ar.<br/>Sua ideia transformada em <em>tecnologia.</em></h1>
        <p>Sites, sistemas e produtos digitais desenvolvidos para empresas que querem crescer.</p>
        <div className="actions"><a className="button primary" href="#contato">Solicitar um Orçamento <ArrowRight size={17}/></a><a className="button glass" href="#projetos">Ver Projetos <ArrowUpRight size={17}/></a></div>
        <div className="proof"><span className="proof-orbit"><i/><i/><i/></span><div><b>Design que valoriza sua marca</b><span>Experiências digitais feitas para gerar confiança</span></div></div>
      </div>
      <div className="orb-scene"><div className="shard s1"/><div className="shard s3"/><div className="shard s2"/><div className="shard s4"/><div className="orb" aria-label="Símbolo V em esfera de vidro azul"><div className="orb-shine"/><span>V</span><div className="water-drops">{Array.from({length: 22}, (_, i) => <i key={i} />)}</div></div><div className="orb-aura"/><div className="orb-glow"/></div>
    </div>
    <div className="service-grid" id="servicos">{services.map(([Icon,title,copy])=><a className="service-card" href="#contato" key={title}><Icon/><h3>{title}</h3><p>{copy}</p><ArrowRight className="card-arrow"/></a>)}</div></section>
    <div className="glass-fragments fragment-left" aria-hidden="true"/><div className="glass-fragments fragment-right" aria-hidden="true"/><section className="benefits" data-reveal>{benefits.map(([Icon,title,copy])=><div key={title}><Icon/><b>{title}</b><span>{copy}</span></div>)}</section>
    <section className="section" id="projetos" data-reveal><div className="section-head"><span>PORTFÓLIO</span><h2>Projetos em <em>Destaque</em></h2><p>Conheça alguns dos projetos desenvolvidos pela VERB SITES.</p></div><div className="projects">{projects.map(([name,desc,label,kind])=><article className="project" key={name}><div className={`laptop ${kind}`}><div className="screen"><div className="screen-art"/><div className="screen-overlay"><small>VERB SITES / PROJETO</small><strong>{label}</strong><span>{desc}</span><i/></div></div><div className="laptop-base"/></div><h3>{name}</h3><p>{desc}</p></article>)}</div></section>
    <section className="section plans" id="planos" data-reveal><div className="section-head"><span>SOLUÇÕES SOB MEDIDA</span><h2>O próximo passo da sua <em>empresa.</em></h2><p>Escolha o ponto de partida. A solução é desenhada para sua necessidade.</p></div><div className="plan-grid">{[["Projeto Essencial","Presença digital profissional para começar com força."],["Projeto Profissional","Experiência completa para marcas que querem crescer."],["Solução Personalizada","Sistemas e produtos digitais sob medida."]].map(([t,d],i)=><article className={i===1?"plan featured":"plan"} key={t}><small>0{i+1}</small><h3>{t}</h3><p>{d}</p><b>Sob consulta</b><a href="#contato">Solicitar proposta <ArrowRight size={16}/></a></article>)}</div></section>
    <section className="contact-banner" data-reveal><div><span>SEU PRÓXIMO PROJETO COMEÇA AQUI</span><h2>Vamos tirar o seu projeto do papel?</h2><p>Transformamos sua ideia em uma solução digital moderna, segura e pronta para crescer.</p></div><a className="button white" href={contact}>Falar com um especialista <ArrowRight size={17}/></a></section>
    <section className="section contact" id="contato" data-reveal><div className="section-head"><span>FALE COM A GENTE</span><h2>Vamos conversar sobre sua ideia.</h2><p>Conte um pouco sobre o que você precisa.</p></div><form onSubmit={submit}><label>Seu nome<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Seu e-mail<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>WhatsApp<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label><label>Tipo de projeto<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>Site profissional</option><option>Landing page</option><option>Sistema web</option><option>MicroSaaS</option><option>Outro</option></select></label><label className="wide">Conte sobre seu projeto<textarea required rows={4} value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></label><button className="button primary" type="submit">Enviar solicitação <ArrowRight size={17}/></button>{status&&<p role="status" className="status">{status}</p>}</form></section>
    <footer><a className="brand" href="#inicio"><span className="brand-mark">V</span><b>VERB <i>SITES</i></b></a><p>Transformando ideias em experiências digitais.</p><small>© {new Date().getFullYear()} VERB SITES. Todos os direitos reservados.</small></footer>
  </main>;
}