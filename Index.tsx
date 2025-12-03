import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Sparkles, 
  Calendar, 
  TrendingUp, 
  Users, 
  Target,
  CheckCircle2,
  Clock,
  Heart,
  Star,
  Zap,
  Gift,
  Mail,
  Phone,
  Instagram
} from "lucide-react";
import heroImage from "@/assets/hero-beauty.jpg";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const Index = () => {
  const calendlyUrl = "https://calendly.com/elevatemarketiing1/agendar-llamada-orientativa-1";

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/30 to-cream min-h-screen flex items-center">
        <div className="absolute inset-0 opacity-10">
          <img 
            src={heroImage} 
            alt="Centro de belleza profesional" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 py-20 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="inline-block mb-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold">
                <Sparkles className="w-4 h-4" />
                Resultados en 14 días
              </span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Consigue{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                15–30 Nuevos Clientes
              </span>
              {" "}al Mes en tu Centro de Belleza
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Con nuestro servicio{" "}
              <span className="font-semibold text-primary">"Acelerador de Clientes Express"</span>
            </p>
            
            <p className="text-lg text-muted-foreground mb-10">
              Resultados rápidos incluso si no tienes tiempo para redes sociales
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Button 
                variant="hero" 
                size="xl"
                onClick={() => window.open(calendlyUrl, '_blank')}
                className="group"
              >
                <Calendar className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Reserva tu Auditoría Gratuita
              </Button>
              <p className="text-sm text-muted-foreground mt-4">
                30 minutos para ver cómo llenar tu agenda en 14 días
              </p>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 80C1200 80 1320 70 1380 65L1440 60V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="hsl(var(--background))"/>
          </svg>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Si tienes un centro de belleza, estética, uñas, spa o peluquería...
              </h2>
              <p className="text-xl text-muted-foreground">Probablemente te pase esto:</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {[
                "Tu agenda está llena algunos días y vacía otros",
                "Te cuesta diferenciarte de otros centros en tu zona",
                "Publicas en Instagram pero no te trae clientes reales",
                "Has probado anuncios y no funcionaron... o perdiste dinero",
                "No tienes tiempo para aprender marketing",
                "Dependes demasiado del boca a boca"
              ].map((problem, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 border-l-4 border-primary hover:shadow-lg transition-shadow">
                    <p className="text-foreground">{problem}</p>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary/10 to-accent/10 p-8 rounded-2xl text-center"
            >
              <Sparkles className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">La buena noticia:</h3>
              <p className="text-lg text-foreground max-w-2xl mx-auto">
                No necesitas complicarte ni pasar horas en redes para tener clientes nuevos cada semana.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Service Section */}
      <section className="py-20 bg-gradient-to-br from-secondary/30 to-cream">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="text-center mb-12">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring" }}
                className="inline-block mb-4"
              >
                <Zap className="w-16 h-16 text-primary mx-auto" />
              </motion.div>
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Acelerador de Clientes Express
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                El sistema rápido y sencillo para conseguir clientes listos para reservar en 7–14 días
              </p>
            </div>

            <Card className="p-8 md:p-12 shadow-xl">
              <h3 className="text-2xl font-bold mb-8 text-center">¿Qué incluye este servicio gancho?</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-10">
                {[
                  { icon: Target, text: "Configuración de un sistema de captación para tu ciudad" },
                  { icon: TrendingUp, text: "Campaña de prueba en Meta Ads (optimizada para llamadas/mensajes)" },
                  { icon: Sparkles, text: "Copywriting profesional para que la gente quiera reservar" },
                  { icon: Calendar, text: "Página de reserva rápida incluida" },
                  { icon: Users, text: "Informe de resultados con número de clientes generados" }
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <p className="text-foreground flex-1">{item.text}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="text-center border-t-2 border-dashed border-primary/20 pt-8">
                <div className="mb-6">
                  <div className="inline-block relative">
                    <span className="text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      GRATIS
                    </span>
                    <span className="absolute -top-4 -right-24 text-sm bg-accent text-white px-3 py-1 rounded-full font-semibold rotate-12">
                      ¡Sin coste!
                    </span>
                  </div>
                  <p className="text-muted-foreground mt-2">
                    Oferta por tiempo limitado
                  </p>
                </div>
                
                <Button 
                  variant="cta" 
                  size="xl" 
                  onClick={() => window.open(calendlyUrl, '_blank')} 
                  className="text-lg"
                >
                  Quiero mi sistema Express →
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Why It Works Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <Star className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Por qué funciona tan bien este sistema
              </h2>
              <p className="text-xl text-muted-foreground">
                Nuestro método está pensado para centros de belleza y estética
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { icon: Target, title: "Clientas locales", desc: "Atraemos clientas de tu zona geográfica concreta" },
                { icon: Users, title: "Sin seguidores", desc: "No necesitas una gran audiencia" },
                { icon: Sparkles, title: "Sin grabar vídeos", desc: "No tienes que crear contenido constantemente" },
                { icon: Clock, title: "Sin estar pendiente", desc: "Olvidate de estar pegada al móvil" },
                { icon: TrendingUp, title: "Resultados inmediatos", desc: "Campañas que funcionan desde el primer día" },
                { icon: Zap, title: "Mensajes automáticos", desc: "Automatización que te ahorra horas" }
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="p-6 hover:shadow-xl transition-all hover:-translate-y-1">
                      <Icon className="w-10 h-10 text-primary mb-4" />
                      <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-secondary/30 to-cream">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto"
          >
            <div className="text-center mb-12">
              <Star className="w-12 h-12 text-primary mx-auto mb-4 fill-primary" />
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Lo que dicen nuestras clientas
              </h2>
              <p className="text-xl text-muted-foreground">
                Historias reales de centros que transformaron su negocio
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "María González",
                  business: "Centro de Estética en Madrid",
                  image: testimonial1,
                  rating: 5,
                  text: "En solo 10 días conseguí 23 nuevas clientas. Mi agenda pasó de tener huecos a estar completa por semanas. El servicio se pagó solo con las primeras reservas."
                },
                {
                  name: "Carmen Ruiz",
                  business: "Salón de Belleza en Barcelona",
                  image: testimonial2,
                  rating: 5,
                  text: "Llevaba años dependiendo del boca a boca. Con este sistema tengo un flujo constante de clientas nuevas cada semana. Es increíble cómo cambió mi negocio."
                },
                {
                  name: "Laura Martínez",
                  business: "Centro de Uñas en Valencia",
                  image: testimonial3,
                  rating: 5,
                  text: "No tenía tiempo para redes sociales y los anuncios que probé antes no funcionaron. Este sistema es diferente: rápido, efectivo y sin complicaciones. 100% recomendado."
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                >
                  <Card className="p-6 h-full hover:shadow-2xl transition-all hover:-translate-y-2 bg-card">
                    <div className="flex flex-col items-center text-center mb-4">
                      <div className="relative mb-4">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name}
                          className="w-20 h-20 rounded-full object-cover border-4 border-primary/20"
                        />
                        <div className="absolute -bottom-2 -right-2 bg-primary rounded-full p-2">
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <h3 className="font-bold text-lg text-foreground">{testimonial.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{testimonial.business}</p>
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                        ))}
                      </div>
                    </div>
                    <p className="text-foreground leading-relaxed italic">
                      "{testimonial.text}"
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <p className="text-muted-foreground mb-6 text-lg">
                Únete a las profesionales que ya están llenando sus agendas
              </p>
              <Button variant="hero" size="xl" onClick={() => window.open(calendlyUrl, '_blank')}>
                <Calendar className="w-5 h-5" />
                Reserva tu Auditoría Gratuita
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="text-center mb-12">
              <TrendingUp className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Resultados que puedes esperar
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Short term */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 h-full shadow-lg">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <Clock className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-6">En los primeros 7–14 días:</h3>
                  <ul className="space-y-4">
                    {[
                      "Nuevos mensajes de clientas interesadas",
                      "Aumento de reservas en tus servicios principales",
                      "Incremento de la visibilidad en tu zona",
                      "Recuperación del dinero invertido",
                      "Agenda más estable y menos vacíos"
                    ].map((result, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{result}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>

              {/* Long term */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 h-full shadow-lg bg-gradient-to-br from-primary/10 to-accent/10">
                  <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <Star className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-6">A largo plazo:</h3>
                  <ul className="space-y-4">
                    {[
                      "Más clientes fieles",
                      "Más visibilidad",
                      "Posibilidad de subir precios",
                      "Mayor tranquilidad económica"
                    ].map((result, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{result}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Button variant="hero" size="xl" onClick={() => window.open(calendlyUrl, '_blank')}>
                <Calendar className="w-5 h-5" />
                Empezar ahora
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Bonus Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <Gift className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Bonus Exclusivos
              </h2>
              <p className="text-xl text-muted-foreground">
                Al contratar el servicio "Acelerador de Clientes Express", te llevas estos 3 eBooks de regalo:
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Guía de Precios",
                  desc: "Cómo fijar precios que atraigan y sean rentables"
                },
                {
                  title: "Retención de Clientes",
                  desc: "Estrategias para que vuelvan una y otra vez"
                },
                {
                  title: "Marketing Local",
                  desc: "Tácticas específicas para destacar en tu zona"
                }
              ].map((bonus, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                >
                  <Card className="p-6 text-center hover:shadow-xl transition-all hover:-translate-y-2 bg-gradient-to-br from-accent/10 to-primary/10">
                    <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Gift className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg mb-3">{bonus.title}</h3>
                    <p className="text-muted-foreground">{bonus.desc}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="audit" className="py-20 bg-gradient-to-br from-primary via-primary to-accent text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <Sparkles className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              ¿Lista para llenar tu agenda?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Reserva tu auditoría gratuita de 30 minutos y descubre cómo conseguir clientes en 14 días
            </p>
            <Button 
              variant="outline" 
              size="xl" 
              onClick={() => window.open(calendlyUrl, '_blank')}
              className="bg-white text-primary hover:bg-white/90 hover:scale-105 font-bold shadow-xl"
            >
              <Calendar className="w-5 h-5" />
              Reservar Auditoría Gratuita
            </Button>
            <p className="mt-6 text-sm opacity-75">
              100% GRATIS - Oferta por tiempo limitado
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-background border-t border-border">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              ¿Tienes preguntas? Contáctanos
            </h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
              <motion.a
                href="mailto:Elevatemarketiing1@gmail.com"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
              >
                <div className="bg-primary/10 p-3 rounded-full group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <span className="font-medium">Elevatemarketiing1@gmail.com</span>
              </motion.a>
              
              <motion.a
                href="https://wa.me/34666511447"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
              >
                <div className="bg-primary/10 p-3 rounded-full group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <span className="font-medium">+34 666 511 447</span>
              </motion.a>
              
              <motion.a
                href="https://instagram.com/elevateagencyy1"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
              >
                <div className="bg-primary/10 p-3 rounded-full group-hover:bg-primary/20 transition-colors">
                  <Instagram className="w-6 h-6 text-primary" />
                </div>
                <span className="font-medium">@elevateagencyy1</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm opacity-75">
            © 2025 Acelerador de Clientes Express. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;