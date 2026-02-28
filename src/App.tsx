import { useState, ReactNode, FC } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageCircle, 
  Star, 
  Heart, 
  Award, 
  Clock, 
  CheckCircle2, 
  X,
  Instagram,
  MapPin
} from 'lucide-react';

// --- Constants ---

const WHATSAPP_NUMBER = "5535997559525";
const WHATSAPP_MESSAGE = "Olá, vim pelo site e gostaria de fazer um pedido.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const COLORS = {
  chocolate: '#5A3A2E',
  beige: '#F5E6D3',
  pink: '#F8C8DC',
  white: '#FFFFFF',
};

const GALLERY_IMAGES = [
  { src: "https://i.imgur.com/HZHfx8c.png", alt: "Ovo de Páscoa Gourmet 1" },
  { src: "https://i.imgur.com/iXyjUhg.png", alt: "Ovo de Páscoa Gourmet 2" },
  { src: "https://i.imgur.com/CB1zpTr.png", alt: "Ovo de Páscoa Gourmet 3" },
  { src: "https://i.imgur.com/phhiyvO.png", alt: "Ovo de Páscoa Gourmet 4" },
  { src: "https://i.imgur.com/CHS8Qe6.png", alt: "Ovo de Páscoa Gourmet 5" },
  { src: "https://i.imgur.com/BZ2wAHL.png", alt: "Ovo de Páscoa Gourmet 6" },
];

const GOURMET_IMAGES = [
  { src: "https://i.imgur.com/LmcW2g1.png", alt: "Doce Gourmet 1" },
  { src: "https://i.imgur.com/xn6yyFH.png", alt: "Doce Gourmet 2" },
  { src: "https://i.imgur.com/rlIHxKk.png", alt: "Doce Gourmet 3" },
];

// --- Components ---

const WhatsAppButton = ({ 
  children, 
  className = "", 
  variant = "primary",
  size = "large" 
}: { 
  children: ReactNode; 
  className?: string; 
  variant?: "primary" | "secondary" | "outline";
  size?: "small" | "medium" | "large";
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl";
  
  const variants = {
    primary: "bg-[#25D366] text-white hover:bg-[#128C7E]", // WhatsApp Green
    secondary: "bg-chocolate text-beige hover:bg-opacity-90",
    outline: "border-2 border-chocolate text-chocolate hover:bg-chocolate hover:text-beige",
  };

  const sizes = {
    small: "px-4 py-2 text-sm",
    medium: "px-6 py-3 text-base",
    large: "px-8 py-4 text-lg w-full sm:w-auto",
  };

  return (
    <a 
      href={WHATSAPP_URL} 
      target="_blank" 
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      <MessageCircle className="w-6 h-6 mr-2" />
      {children}
    </a>
  );
};

const Section = ({ 
  children, 
  className = "", 
  id = "" 
}: { 
  children: ReactNode; 
  className?: string; 
  id?: string;
}) => (
  <section id={id} className={`py-16 px-4 md:px-8 max-w-4xl mx-auto ${className}`}>
    {children}
  </section>
);

const FadeIn: FC<{ children: ReactNode; delay?: number }> = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-beige text-chocolate font-sans overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <header className="relative w-full min-h-[80vh] flex flex-col items-center justify-center text-center px-4 pt-20 pb-10 overflow-hidden bg-beige">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
           <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-pink-200/30 rounded-full blur-3xl"></div>
           <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] bg-chocolate/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            {/* Circular Hero Image */}
            <div className="relative mb-8 group">
              <div className="absolute inset-0 bg-pink-300 rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
              <img 
                src="https://i.imgur.com/c8tUd66.jpeg" 
                alt="Bolo Gourmet Delicioso" 
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover shadow-2xl border-4 border-white"
              />
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-chocolate mb-4 leading-tight">
              Sou a doceira <span className="text-pink-500">Tânia Trotta</span>
            </h1>
            <p className="text-lg md:text-xl text-chocolate/80 font-medium leading-relaxed mb-8 max-w-lg">
              Amo criar doces artesanais que impressionam no sabor e encantam em cada detalhe.
            </p>
            <div className="flex flex-col items-center gap-3 w-full">
              <WhatsAppButton size="large" className="w-full sm:w-auto shadow-pink-200/50 shadow-xl">
                Quero fazer meu pedido
              </WhatsAppButton>
              <p className="text-sm text-chocolate/60 font-medium px-3 py-1 rounded-full">
                <Clock className="w-3 h-3 inline mr-1" />
                Atendimento rápido pelo WhatsApp
              </p>
            </div>
          </motion.div>
        </div>
      </header>

      {/* 2. GALLERY SECTION - EASTER EGGS */}
      <Section id="gallery-easter" className="bg-white rounded-3xl shadow-sm my-8 mx-4 md:mx-auto">
        <FadeIn>
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-chocolate mb-2">
              Nossos deliciosos <span className="text-pink-500">Ovos de Páscoa</span>
            </h2>
            <p className="text-gray-600 italic">Feitos com chocolate nobre e muito recheio!</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
            {GALLERY_IMAGES.map((img, index) => (
              <motion.div 
                key={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="aspect-square rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-lg transition-shadow"
                onClick={() => setSelectedImage(img.src)}
              >
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </Section>

      {/* 2.1 GALLERY SECTION - GOURMET SWEETS */}
      <Section id="gallery-gourmet" className="my-8 mx-4 md:mx-auto">
        <FadeIn>
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-chocolate mb-2">
              Doces Gourmet feitos com <span className="text-pink-500">muito carinho!!</span>
            </h2>
            <p className="text-sm text-gray-500 md:hidden animate-pulse">
              ← Arraste para o lado →
            </p>
          </div>

          <div className="flex overflow-x-auto gap-4 pb-8 -mx-4 px-4 snap-x snap-mandatory md:grid md:grid-cols-3 md:overflow-visible md:pb-0 md:gap-6 md:mx-0 md:px-0 scrollbar-hide">
            {GOURMET_IMAGES.map((img, index) => (
              <motion.div 
                key={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-shrink-0 w-[80vw] sm:w-[45vw] md:w-auto snap-center aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-xl transition-shadow border-4 border-white"
                onClick={() => setSelectedImage(img.src)}
              >
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </Section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-4 right-4 text-white bg-white/10 p-2 rounded-full hover:bg-white/20"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selectedImage} 
              alt="Zoom" 
              className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. ABOUT SECTION */}
      <Section className="text-center">
        <FadeIn>
          <div className="bg-pink-100/50 p-8 rounded-3xl border border-pink-200">
            <div className="w-20 h-20 bg-pink-200 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
              <Heart className="w-10 h-10 text-pink-600" fill="currentColor" />
            </div>
            
            <h2 className="text-3xl font-serif font-bold mb-6">Feito com Amor</h2>
            
            <p className="text-lg text-gray-700 leading-relaxed mb-8 max-w-2xl mx-auto">
              "Sou apaixonada por criar doces que tornam momentos ainda mais especiais. 
              Cada detalhe é pensado com carinho, desde a escolha dos ingredientes até o acabamento final."
            </p>

            <ul className="text-left max-w-md mx-auto space-y-3 bg-white p-6 rounded-xl shadow-sm">
              {[
                "Produção 100% artesanal",
                "Ingredientes de alta qualidade",
                "Capricho em cada detalhe",
                "Atendimento direto comigo"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-chocolate font-medium">
                  <CheckCircle2 className="w-5 h-5 text-pink-500 mr-3 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </Section>

      {/* 4. SOCIAL PROOF (Text Only) */}
      <Section className="bg-chocolate text-beige rounded-3xl text-center py-12">
        <FadeIn>
          <div className="flex justify-center mb-4 space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-6 h-6 text-yellow-400 fill-current" />
            ))}
          </div>
          <h3 className="text-2xl font-serif font-bold mb-4">Qualidade Garantida</h3>
          <p className="text-lg opacity-90 max-w-xl mx-auto italic">
            "Todos os doces são produzidos artesanalmente sob encomenda, garantindo o frescor e o sabor único que você merece."
          </p>
        </FadeIn>
      </Section>

      {/* 5. DIFFERENTIALS */}
      <Section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Star, title: "Feito sob encomenda", desc: "Exclusivo para você" },
            { icon: Heart, title: "Produção artesanal", desc: "Feito à mão com carinho" },
            { icon: Award, title: "Ingredientes selecionados", desc: "O melhor sabor" },
            { icon: CheckCircle2, title: "Acabamento profissional", desc: "Beleza em cada detalhe" },
            { icon: MessageCircle, title: "Atendimento personalizado", desc: "Direto com a Tânia" },
          ].map((item, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center border border-beige h-full flex flex-col items-center justify-center">
                <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center mb-4 text-pink-500">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* 6. INTERMEDIATE CTA */}
      <Section className="text-center">
        <FadeIn>
          <div className="bg-gradient-to-r from-pink-100 to-beige p-8 md:p-12 rounded-3xl shadow-lg">
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">
              Seu doce perfeito está a uma mensagem de distância.
            </h2>
            <div className="mt-8 flex flex-col items-center">
              <WhatsAppButton variant="primary">
                Falar comigo no WhatsApp
              </WhatsAppButton>
              <p className="mt-3 text-sm text-gray-500 font-medium">Resposta rápida</p>
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* 7. HOW IT WORKS */}
      <Section>
        <h2 className="text-3xl font-serif font-bold text-center mb-10">Como Funciona</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { step: "1", title: "Você me chama", desc: "Clique no botão do WhatsApp" },
            { step: "2", title: "Me conta tudo", desc: "Diga como deseja seu doce" },
            { step: "3", title: "Eu preparo", desc: "Tudo com carinho para você" },
          ].map((item, index) => (
            <FadeIn key={index} delay={index * 0.2}>
              <div className="relative flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-chocolate text-beige rounded-full flex items-center justify-center text-2xl font-bold mb-4 shadow-lg z-10 relative">
                  {item.step}
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-chocolate/20 -z-0" />
                )}
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* 9. FINAL CTA */}
      <section className="py-20 px-4 bg-chocolate text-beige text-center">
        <FadeIn>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 leading-tight">
              Agora é sua vez de ter doces incríveis feitos especialmente para você.
            </h2>
            <p className="text-xl opacity-90 mb-10 font-light">
              Clique abaixo e faça seu pedido.
            </p>
            <WhatsAppButton variant="primary" size="large" className="bg-white text-chocolate hover:bg-gray-100 hover:text-chocolate shadow-white/20">
              Fazer pedido agora
            </WhatsAppButton>
          </div>
        </FadeIn>
      </section>

      {/* 10. FOOTER */}
      <footer className="bg-[#4a2e25] text-beige/60 py-12 px-4 text-center">
        <div className="max-w-md mx-auto space-y-6">
          <div>
            <h3 className="text-2xl font-serif text-beige font-bold mb-1">Tânia Trotta</h3>
            <p className="text-sm uppercase tracking-widest text-pink-300/80">Doceria Artesanal</p>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-sm">
            <MapPin className="w-4 h-4" />
            <span>Borda da Mata - MG</span>
          </div>

          <a 
            href="https://www.instagram.com/taniatrottadoces/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-beige hover:text-white transition-colors"
          >
            <Instagram className="w-5 h-5" />
            <span>@taniatrottadoces</span>
          </a>

          <div className="pt-8 border-t border-white/10 text-xs">
            <p>&copy; {new Date().getFullYear()} Tânia Trotta Doces. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
