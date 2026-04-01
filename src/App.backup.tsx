import React, { useState } from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  TrendingDown, 
  Clock, 
  Scale, 
  Landmark, 
  ShieldAlert,
  Plus,
  Minus,
  ArrowRight,
  Users,
  Phone,
  ArrowDown
} from 'lucide-react';
import { motion } from 'motion/react';

const AccordionItem = ({ question, answer }: { question: string, answer: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200">
      <button
        className="w-full py-6 text-left flex justify-between items-center focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="text-xl font-semibold text-slate-900 pr-8 group-hover:text-primary transition-colors">{question}</h3>
        {isOpen ? (
          <Minus className="text-secondary flex-shrink-0 w-6 h-6" />
        ) : (
          <Plus className="text-slate-400 flex-shrink-0 w-6 h-6 group-hover:text-secondary transition-colors" />
        )}
      </button>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="pb-6 text-slate-600 leading-relaxed text-lg"
        >
          {answer}
        </motion.div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <div className="font-sans text-slate-900 bg-white selection:bg-secondary/20 selection:text-primary">
      
      {/* Sticky Header */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 h-20">
        <div className="container mx-auto px-6 h-full flex items-center justify-between max-w-7xl">
          <div className="text-primary font-extrabold text-3xl tracking-tighter flex items-center gap-2">
            <Scale className="w-8 h-8 text-secondary" />
            DEUCOR
          </div>
          <div className="flex items-center gap-6">
            <a href="tel:910133298" className="hidden md:flex items-center gap-2 text-slate-700 hover:text-primary font-bold text-lg transition-colors">
              <Phone className="w-5 h-5 text-secondary" />
              910 133 298
            </a>
            <button className="bg-secondary hover:bg-secondary-dark text-white px-6 py-2.5 rounded-lg font-semibold transition-all shadow-lg shadow-secondary/30 transform hover:-translate-y-0.5">
              Asesoría Gratuita
            </button>
          </div>
        </div>
      </header>

      {/* 1. Hero Section */}
      <section className="relative bg-primary text-white overflow-hidden pt-32 pb-24 lg:pt-40 lg:pb-32">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/corporate/1920/1080" 
            alt="Oficina corporativa" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-3/5">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
              >
                Salva a tu empresa y <span className="text-secondary">protege tu patrimonio</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-xl md:text-2xl text-slate-200 font-medium mb-8 leading-relaxed"
              >
                Si es posible todavía, rescatamos tu negocio. Pero sobre todo, evitamos que te arruines la vida como administrador.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-6 mb-10 text-xl md:text-2xl text-slate-100 font-light"
              >
                <p className="flex items-center gap-4 bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/10">
                  <Clock className="text-secondary w-8 h-8 flex-shrink-0" />
                  <span className="font-medium">Trámites rápidos (presentamos en 2 semanas)</span>
                </p>
                <p className="flex items-center gap-4 bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/10">
                  <Landmark className="text-secondary w-8 h-8 flex-shrink-0" />
                  <span className="font-medium">Iniciamos desde solo 600€ <span className="text-lg text-slate-300 ml-2 font-normal block sm:inline">(coste total aprox. 1800€)</span></span>
                </p>
              </motion.div>
            </div>

            <div className="lg:w-2/5 w-full max-w-md relative">
              {/* Stamp */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                animate={{ opacity: 1, scale: 1, rotate: -12 }}
                transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
                className="absolute -top-12 -right-6 md:-right-12 z-20"
              >
                <div className="bg-secondary text-white font-bold text-center p-3 rounded-full w-32 h-32 md:w-40 md:h-40 flex items-center justify-center border-4 border-dashed border-white shadow-2xl">
                  <span className="text-sm md:text-base leading-tight uppercase tracking-wider">Concurso de acreedores para empresas</span>
                </div>
              </motion.div>

              {/* Form */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white rounded-2xl p-8 shadow-2xl text-slate-900 relative z-10"
              >
                <h3 className="text-2xl font-bold mb-2 text-center">Asesoría Gratuita</h3>
                <p className="text-slate-500 text-center mb-6 text-sm">Déjanos tus datos y nuestro equipo legal te contactará de inmediato.</p>
                
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Nombre completo</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="Ej. Juan Pérez" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Teléfono</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="Ej. 600 000 000" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Email</label>
                    <input type="email" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="juan@empresa.com" />
                  </div>
                  <button className="w-full bg-secondary hover:bg-secondary-dark text-white font-bold py-4 px-8 rounded-lg text-lg transition-all shadow-lg hover:shadow-secondary/40 mt-2">
                    Pide tu Asesoría Gratuita
                  </button>
                  <p className="text-xs text-slate-400 text-center mt-4">Tus datos están seguros con nosotros.</p>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Value Proposition */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
          <img 
            src="https://picsum.photos/seed/office/1920/1080" 
            alt="Fondo oficina" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">
              PRESENTAMOS TU CONCURSO EN MENOS DE 2 SEMANAS
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Si ya estás en insolvencia o la ves venir, lo peor es esperar. Te diseñamos la estrategia y tramitamos tu concurso con un equipo de abogados y economistas expertos en la materia.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-2xl shadow-md border-t-4 border-primary hover:-translate-y-1 transition-transform">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary">
                <Users className="w-8 h-8" />
              </div>
              <p className="text-slate-700 text-lg leading-relaxed">
                <span className="font-bold text-slate-900 block mb-2 text-xl">Primera asesoría con nuestro equipo SIN COSTE.</span> Aquí ya obtendrás algunas de las respuestas que más necesitas AHORA.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-md border-t-4 border-secondary hover:-translate-y-1 transition-transform">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6 text-secondary">
                <Clock className="w-8 h-8" />
              </div>
              <p className="text-slate-700 text-lg leading-relaxed">
                <span className="font-bold text-slate-900 block mb-2 text-xl">Presentación del CONCURSO en menos de 2 semanas</span> (si se aporta toda la documentación)
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md border-t-4 border-primary hover:-translate-y-1 transition-transform">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary">
                <Landmark className="w-8 h-8" />
              </div>
              <p className="text-slate-700 text-lg leading-relaxed">
                <span className="font-bold text-slate-900 block mb-2 text-xl">Comenzamos a tramitar tu proceso por 600€.</span> El coste total habitual es de 1.800€ y te damos facilidades de pago.
              </p>
            </div>
          </div>

          <div className="text-center">
            <button className="bg-secondary hover:bg-secondary-dark text-white font-bold py-4 px-10 rounded-xl text-xl transition-all shadow-xl hover:shadow-secondary/40 inline-flex items-center gap-3">
              Quiero solicitar mi asesoría gratuita
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Diagnosis Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4">
              ¿Necesitas un concurso de acreedores?
            </h2>
            <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto">
              Si te identificas con alguna de estas situaciones, es urgente analizar tu caso:
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mb-20">
            {[
              { icon: <TrendingDown />, text: "Tesorería rota (pagas una deuda con otra)" },
              { icon: <Clock />, text: "Retrasos con proveedores, nóminas o impuestos" },
              { icon: <Scale />, text: "Requerimientos, ejecuciones o embargos" },
              { icon: <Landmark />, text: "Banca cerrando el grifo / pólizas al límite" },
              { icon: <AlertTriangle />, text: "Pérdida de control: cada semana es una urgencia" }
            ].map((item, index) => (
              <div key={index} className="w-full md:w-[calc(33.333%-1rem)] lg:w-[calc(33.333%-1rem)] max-w-sm flex flex-col items-center text-center p-8 bg-slate-50 rounded-2xl border-2 border-slate-100 shadow-sm hover:border-secondary/50 transition-colors">
                <div className="text-secondary mb-6 bg-white p-4 rounded-full shadow-sm">
                  {React.cloneElement(item.icon as React.ReactElement, { className: "w-10 h-10" })}
                </div>
                <p className="text-slate-900 font-bold text-xl leading-tight">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="relative bg-primary text-white p-12 rounded-3xl text-center shadow-2xl max-w-4xl mx-auto overflow-hidden">
            <img 
              src="https://picsum.photos/seed/success/1000/400" 
              alt="Oportunidad de negocio" 
              className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-luminosity"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-extrabold mb-10">
                El concurso no es una derrota. <br className="hidden md:block" /><span className="text-secondary text-4xl md:text-5xl mt-2 block">ES UNA OPORTUNIDAD</span>
              </h3>
              <button className="bg-secondary hover:bg-secondary-dark text-white font-bold py-5 px-10 rounded-xl text-xl transition-all shadow-xl hover:shadow-secondary/40 inline-flex items-center gap-3 w-full sm:w-auto justify-center">
                Quiero saber si debo presentar concurso
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Risk Section (Administrator Focus) */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
          <img 
            src="https://picsum.photos/seed/stress/1920/1080" 
            alt="Administrador preocupado" 
            className="w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900/50"></div>
        </div>
        
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 text-red-400 font-bold text-sm uppercase tracking-wider mb-6 border border-red-500/30">
              <ShieldAlert className="w-5 h-5" />
              Alerta para Administradores
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Tu patrimonio personal está <span className="text-red-400">en grave riesgo</span> si no actúas
            </h2>
            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed">
              La ley es implacable: tienes la obligación de solicitar el concurso dentro de los <strong>2 meses</strong> desde que conoces la insolvencia. Retrasarlo puede derivar las deudas de la empresa directamente a tu bolsillo.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-slate-800/60 backdrop-blur-md p-8 rounded-2xl border border-slate-700 hover:border-red-500/50 transition-colors shadow-2xl">
              <Landmark className="w-12 h-12 text-red-400 mb-6" />
              <h3 className="text-2xl font-bold mb-3">Embargo de Bienes</h3>
              <p className="text-slate-400 text-lg">Tus cuentas, tu casa y tus ahorros personales pueden ser embargados para pagar las deudas de la sociedad.</p>
            </div>
            <div className="bg-slate-800/60 backdrop-blur-md p-8 rounded-2xl border border-slate-700 hover:border-red-500/50 transition-colors shadow-2xl">
              <Users className="w-12 h-12 text-red-400 mb-6" />
              <h3 className="text-2xl font-bold mb-3">Responsabilidad Solidaria</h3>
              <p className="text-slate-400 text-lg">Pasarás a responder con tu patrimonio presente y futuro de las deudas generadas por la empresa.</p>
            </div>
            <div className="bg-slate-800/60 backdrop-blur-md p-8 rounded-2xl border border-slate-700 hover:border-red-500/50 transition-colors shadow-2xl">
              <Scale className="w-12 h-12 text-red-400 mb-6" />
              <h3 className="text-2xl font-bold mb-3">Inhabilitación</h3>
              <p className="text-slate-400 text-lg">Puedes ser inhabilitado para administrar bienes ajenos o representar a cualquier persona durante años.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 items-center">
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-5 px-10 rounded-xl text-xl transition-all shadow-lg shadow-red-600/30 flex items-center gap-3 w-full sm:w-auto justify-center">
              Proteger mi patrimonio ahora
              <ArrowRight className="w-6 h-6" />
            </button>
            <p className="text-slate-400 text-sm max-w-xs text-center sm:text-left">Asesoría confidencial y gratuita para evaluar tu nivel de riesgo actual.</p>
          </div>
        </div>
      </section>

      {/* 5. Methodology Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
          <img 
            src="https://picsum.photos/seed/meeting/800/1200" 
            alt="Reunión de equipo" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
              ¿Cómo trabajamos en Deucor?
            </h2>
          </div>

          <div className="space-y-16">
            {/* Step 1 */}
            <div className="bg-slate-50 rounded-3xl p-8 md:p-12 border-2 border-slate-100 shadow-sm relative">
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white text-2xl font-bold py-3 px-8 rounded-full shadow-lg whitespace-nowrap">
                1. En la primera asesoría gratuita:
              </div>
              
              <div className="grid md:grid-cols-3 gap-8 mt-8">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6 text-secondary">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <p className="text-lg font-bold text-slate-900">Diagnóstico del caso</p>
                  <p className="text-slate-600 mt-2">(insolvencia actual/inminente y viabilidad)</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6 text-secondary">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <p className="text-lg font-bold text-slate-900">Estrategia</p>
                  <p className="text-slate-600 mt-2">continuidad, negociación/reestructuración o liquidación ordenada</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6 text-secondary">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <p className="text-lg font-bold text-slate-900">Checklist y Calendario</p>
                  <p className="text-slate-600 mt-2">Documentación y calendario de actuación si decidís contratarnos.</p>
                </div>
              </div>
            </div>

            {/* Arrow Down */}
            <div className="flex justify-center">
              <ArrowDown className="w-12 h-12 text-slate-300" />
            </div>

            {/* Step 2 */}
            <div className="bg-slate-50 rounded-3xl p-8 md:p-12 border-2 border-slate-100 shadow-sm relative">
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white text-2xl font-bold py-3 px-8 rounded-full shadow-lg whitespace-nowrap">
                2. Presentación del Concurso
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <p className="text-lg font-bold text-slate-900">Preparamos y presentamos</p>
                  <p className="text-slate-600 mt-2">el concurso en menos de 2 semanas (desde que tenemos toda la documentación)</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <p className="text-lg font-bold text-slate-900">Te acompañamos</p>
                  <p className="text-slate-600 mt-2">durante el procedimiento y nos encargamos de todo.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-16">
            <button className="bg-secondary hover:bg-secondary-dark text-white font-bold py-5 px-10 rounded-xl text-xl transition-all shadow-xl hover:shadow-secondary/40 inline-flex items-center gap-3 w-full sm:w-auto justify-center">
              Quiero solicitar la Asesoría Gratuita
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Social Proof & Authority */}
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid sm:grid-cols-2 gap-12 text-center divide-y sm:divide-y-0 sm:divide-x divide-primary-dark">
            <div className="py-4">
              <div className="text-6xl md:text-7xl font-extrabold text-secondary mb-4">+500</div>
              <div className="text-xl text-slate-200 font-bold tracking-wider uppercase">Concursos Presentados</div>
            </div>
            <div className="py-4">
              <div className="text-6xl md:text-7xl font-extrabold text-secondary mb-4">+15</div>
              <div className="text-xl text-slate-200 font-bold tracking-wider uppercase">Años de Experiencia</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials / Success Cases (Placeholder) */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 max-w-6xl text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-16">
            Casos de Éxito y Testimonios
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Placeholder Cards */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-left">
                <div className="flex text-secondary mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-6 h-6 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
                <p className="text-slate-600 italic mb-6">"Espacio reservado para el testimonio del cliente. Aquí se detallará cómo Deucor ayudó a salvar la empresa o proteger al administrador."</p>
                <p className="font-bold text-slate-900">- Cliente Satisfecho</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1/2 h-full opacity-5 pointer-events-none">
          <img 
            src="https://picsum.photos/seed/documents/800/1200" 
            alt="Documentos legales" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
              Preguntas frecuentes
            </h2>
          </div>

          <div className="bg-slate-50 rounded-3xl shadow-sm border border-slate-200 p-8 md:p-12">
            <AccordionItem 
              question="1) ¿Qué es exactamente un concurso de acreedores?"
              answer="Es un procedimiento legal para ordenar la situación de una empresa que no puede pagar sus deudas (o está a punto de no poder). Sirve para poner estructura a lo que hoy es caos: identificar acreedores, deudas, activos, y decidir la mejor salida según la viabilidad (continuar con un plan, pactar un convenio o cerrar de forma ordenada)."
            />
            <AccordionItem 
              question="2) ¿Presentar concurso significa cerrar la empresa?"
              answer={
                <>
                  <p className="mb-3">No necesariamente. Hay concursos que buscan continuidad: reorganizar pagos, negociar quitas/esperas, vender una unidad productiva o reestructurar la deuda para seguir operando.</p>
                  <p>Si la empresa no es viable, el concurso también permite una liquidación ordenada, evitando improvisaciones y reduciendo daños. La clave es evaluar a tiempo.</p>
                </>
              }
            />
            <AccordionItem 
              question="3) ¿Cuándo sé que “toca” concurso?"
              answer={
                <>
                  <p className="mb-3">Suele ser el momento cuando ocurre una de estas situaciones:</p>
                  <ul className="list-disc pl-5 space-y-2 mb-3">
                    <li>Impagos recurrentes o pagos “a trozos”</li>
                    <li>Tesorería estructuralmente negativa (pagar una deuda con otra)</li>
                    <li>Presión constante de acreedores, requerimientos o ejecuciones</li>
                    <li>Pólizas al límite, banca cerrando financiación, proveedores cortando</li>
                    <li>No puedes cumplir obligaciones de forma generalizada</li>
                  </ul>
                  <p>En la asesoría te diremos si estás en insolvencia actual, inminente o si hay alternativas antes del concurso.</p>
                </>
              }
            />
            <AccordionItem 
              question="4) Soy administrador: ¿qué me juego si lo dejo pasar?"
              answer={
                <>
                  <p className="mb-3">Además del estrés diario, puedes complicarte por no actuar con diligencia cuando la insolvencia es evidente. En ciertos escenarios, retrasar decisiones o hacerlo tarde puede aumentar riesgos para el administrador.</p>
                  <p>Por eso el enfoque es actuar con método: diagnóstico, estrategia y calendario. No es alarmismo: es gestión responsable.</p>
                </>
              }
            />
            <AccordionItem 
              question="5) ¿Cuánto tarda todo el proceso?"
              answer={
                <>
                  <p className="mb-3">Depende del caso y del juzgado, pero para que tengas referencias claras:</p>
                  <ul className="space-y-2">
                    <li><strong>Presentación:</strong> podemos presentar en menos de 2 semanas si aportas la documentación necesaria.</li>
                    <li><strong>Duración:</strong> según nuestra experiencia, muchos casos se encaminan en torno a 4-6 meses (pero puede ser más o menos según complejidad).</li>
                  </ul>
                </>
              }
            />
            <AccordionItem 
              question="6) ¿Cuánto me va a costar que llevéis mi caso?"
              answer={
                <>
                  <ul className="space-y-2 mb-3">
                    <li><strong>Primera asesoría:</strong> gratuita.</li>
                    <li><strong>Inicio del proceso:</strong> desde 600€ (para poner el caso en marcha y arrancar documentación/estrategia).</li>
                    <li><strong>Coste total orientativo:</strong> 1.800€ + IVA, con posibilidad de fraccionar (según caso y complejidad).</li>
                  </ul>
                  <p>Tras ver tu situación te damos el coste exacto, sin sorpresas.</p>
                </>
              }
            />
          </div>
        </div>
      </section>

      {/* 8. Footer / Conversion Closure */}
      <section className="relative py-32 bg-primary text-white border-t-8 border-secondary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/building/1920/600" 
            alt="Edificio corporativo" 
            className="w-full h-full object-cover opacity-10 mix-blend-luminosity"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/90"></div>
        </div>
        <div className="container mx-auto px-6 max-w-5xl text-center relative z-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            No dejes que el tiempo <br className="hidden md:block" /><span className="text-secondary">juegue en tu contra</span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-200 mb-12 max-w-3xl mx-auto">
            Esperar suele empeorar la situación y aumentar la presión sobre la empresa y sobre ti como administrador.
          </p>
          
          <div className="flex flex-col items-center gap-8">
            <button className="bg-secondary hover:bg-secondary-dark text-white font-bold py-6 px-12 rounded-2xl text-2xl transition-all shadow-[0_0_40px_rgba(240,135,72,0.4)] hover:shadow-[0_0_60px_rgba(240,135,72,0.6)] transform hover:-translate-y-1 flex items-center gap-4 w-full sm:w-auto justify-center">
              Quiero mi asesoría gratuita cuanto antes
              <ArrowRight className="w-8 h-8" />
            </button>
            
            <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 text-base text-slate-300 font-medium bg-black/20 py-4 px-8 rounded-full backdrop-blur-sm">
              <span className="flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-secondary" /> Confidencialidad total</span>
              <span className="hidden sm:inline text-slate-500">•</span>
              <span className="flex items-center gap-2"><Clock className="w-5 h-5 text-secondary" /> Respuesta rápida</span>
              <span className="hidden sm:inline text-slate-500">•</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-secondary" /> Sin compromiso</span>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
            <div className="text-white font-extrabold text-2xl tracking-tighter flex items-center gap-2">
              <Scale className="w-6 h-6 text-secondary" />
              DEUCOR
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
              <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
              <a href="#" className="hover:text-white transition-colors">Aviso Legal</a>
              <a href="#" className="hover:text-white transition-colors">Política de Cookies</a>
            </div>
          </div>
          <div className="text-center md:text-left text-sm border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} Deucor. Todos los derechos reservados.</p>
            <p>Diseñado para proteger tu futuro.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
