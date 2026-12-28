
const experiences = [
  {
    period: "OCT, 2026 — ACTUALIDAD",
    role: "Analista de seguridad de la información - GRC",
    company: "Telefónica Innovación Digital",
    logo:"telefonica.png",
    description:
      "Trabajo en el área CISO, donde se realizan tareas de gobierno, riesgo y cumplimiento. He estado involucrado en procesos de assessmet, donde he trabajado con normativa ISO 27001, CRA, ENS y DORA. Realización de informes, excels con los controles de las diferentes normativas y encargado de inventario de la normativa.",
    technologies: ["Charlas formativas", "Redacción de informes", "Pentesting", "Kali Linux", "Wordpress"],
    current: true,
  },
  {
    period: "JUN, 2025 — SEP, 2025",
    role: "Analista de ciberseguridad",
    company: "Novalock System",
    logo:"n3.png",
    description:
      "Realización de tareas de pentesting a diferentes webs, recogiendo el procedimiento en su respectivo informe. Impartimos charlas de ciberseguridad a empresas de otros sectores y aprendí a realizar informes técnicos.",
    technologies: ["Charlas formativas", "Redacción de informes", "Pentesting", "Kali Linux", "Wordpress"],
    current: true,
  },
  {
    period: "FEB, 2025 — JUN, 2025",
    role: "Analista de ciberseguridad - Prácticas",
    company: "Tesa Energía",
    logo:"tesa2.png",
    description:
      "Prácticas de ciberseguridad donde se impartión un curso de formación inicial, con el que obtuve los conocimientos básicos y esenciales de la ciberseguridad",
    technologies: ["Redes", "Control de inventario tecnológico", "Pentesting Web", "Metasploit"],
    current: false,
  },
  {
    period: "JUN, 2024 — SEP, 2024",
    role: "Peón",
    company: "Helados la Perla",
    logo:"perla3.png",
    description:
      "Trabajé en la empresa de fabricación de helados, donde aprendí a trabajar bajo presión, en equipo y a ser constante con mis responsabilidades.",
    technologies: ["Trabajo en Equipo", "Trabajo bajo presión", "Constancia", "Compañerismo"],
    current: false,
  },
];


export const Experience = () => {
    return (
  
    <section id="experience" className="py-32 relative overflow-hidden">

    <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 " />

    
    <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">

            <span 
            className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Trayectoria
            </span>
            <h2
            className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
              Experiencia{" "} 
              <span className="font-serif italic font-normal text-white">
              {" "}
               profesional.
              </span>
            </h2>

            <p 
            className="text-muted-foreground animate-fade-in animation-delay-200"
            >
            Experiencias en entornos laborales donde he tratado con personas y he visto de primera mano la importancia de entender la 
            mente del empresario para lograr los objetivos de la manera mas eficiente y profesional posible 
            </p>
        </div>

        {/* Timeline */}
       <div className="relative">
  <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />
 
   {/* Experience Items */}
   <div className="space-y-12">
     {experiences.map((exp, idx) => (
       <div
         key={idx}
         className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
         style={{ animationDelay: `${(idx + 1) * 150}ms` }}
       >
         {/* Timeline Dot */}
         <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
           {exp.current && (
             <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75"/>
           )}
         </div>

         {/* Content */}
         <div className={`pl-8 md:pl-0 ${idx % 2 === 0 ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}>
          
          {/* Tarjeta con overflow-hidden para contener la marca de agua */}
          <div className="glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500 relative overflow-hidden">
            
            {/* LOGO DE FONDO EN LA ESQUINADA CONTRARIA AL TÍTULO */}
            {exp.logo && (
              <div className={`absolute -top-4 ${idx % 2 === 0 ? "-left-0.2" : "-right-0.5"} w-24 h-36 pointer-events-none opacity-[0.1] filter contrast-125 z-0`}>
                <img 
                  src={`formation/${exp.logo}`} 
                  alt="" 
                  className="w-full h-full object-contain"
                />
              </div>
            )}

            {/* CONTENIDO DE LA TARJETA (z-10 para estar por encima del fondo) */}
            <div className="z-10 relative">
              <span className="text-sm text-primary font-medium block">{exp.period}</span>
              <h3 className="text-xl font-semibold mt-1">{exp.role}</h3>
              <p className="text-muted-foreground">{exp.company}</p>
              <p className="text-sm text-muted-foreground mt-4">{exp.description}</p>
              
              <div className={`flex flex-wrap gap-2 mt-4 ${idx % 2 === 0 ? "md:justify-end" : ""}`}>
                {exp.technologies.map((tech, techIdx) => (
                  <span 
                    key={techIdx}
                    className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground border border-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>
         </div>
       </div>
     ))}
   </div>
</div>
    </div>


        </section>

    );
};