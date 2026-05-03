import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Target, 
  Lightbulb, 
  Cpu, 
  Users, 
  Linkedin, 
  Facebook, 
  ArrowRight, 
  ExternalLink,
  Info,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Maximize2
} from 'lucide-react';
import { STRATEGY, PUBLICATIONS } from './constants';

const ICON_MAP: Record<string, React.ReactNode> = {
  Heart: <Heart className="w-6 h-6" />,
  Target: <Target className="w-6 h-6" />,
  Lightbulb: <Lightbulb className="w-6 h-6" />,
  Cpu: <Cpu className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />
};

export default function App() {
  const [selectedPost, setSelectedPost] = useState<typeof PUBLICATIONS[0] | null>(null);

  return (
    <div className="min-h-screen pb-20">
      {/* Header / Hero */}
      <header className="relative py-20 px-6 max-w-7xl mx-auto overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-brand-sage/10 text-brand-sage text-sm font-medium mb-6">
            <Calendar className="w-4 h-4" />
            <span>Stratégie Éditoriale 2026</span>
          </div>
          <h1 className="text-6xl md:text-8xl serif font-bold tracking-tight mb-6">
            ACIAH
          </h1>
          <p className="text-xl md:text-2xl text-brand-earth/70 max-w-2xl mx-auto italicserif">
            "{STRATEGY.positioning}"
          </p>
        </motion.div>
        
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-sage/5 rounded-full blur-3xl -z-0 translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl -z-0 -translate-x-1/4 translate-y-1/4" />
      </header>

      <main className="max-w-7xl mx-auto px-6 space-y-32">
        
        {/* Objectives & Tone */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="card p-10 space-y-8">
            <h2 className="text-3xl serif font-bold">Objectifs Clés</h2>
            <ul className="space-y-4">
              {STRATEGY.goals.map((goal, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="mt-1 p-1 rounded-full bg-brand-sage/20 text-brand-sage">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-lg text-brand-earth/80">{goal}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-10 space-y-8 bg-brand-earth text-brand-cream border-none">
            <h2 className="text-3xl serif font-bold">L'Esprit ACIAH</h2>
            <div className="flex flex-wrap gap-3">
              {STRATEGY.tone.map((t, idx) => (
                <span key={idx} className="px-4 py-2 border border-brand-cream/20 rounded-full text-sm font-medium">
                  {t}
                </span>
              ))}
            </div>
            <p className="text-brand-cream/70 leading-relaxed">
              Le ton de communication doit refléter la bienveillance et l'accessibilité. Chaque mot doit rassurer l'utilisateur débutant tout en affirmant l'expertise de l'association.
            </p>
            <div className="pt-4">
              <span className="text-xs uppercase tracking-widest text-brand-cream/40 block mb-4">Appels à l'action</span>
              <div className="flex flex-wrap gap-2 text-xs">
                {STRATEGY.cta.map((c, idx) => (
                  <span key={idx} className="bg-brand-cream/10 px-3 py-1 rounded italic">{c}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pillars */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl serif font-bold">Piliers Éditoriaux</h2>
            <p className="text-brand-earth/60">Les 5 axes majeurs de notre narration en 2026</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {STRATEGY.pillars.map((pillar) => (
              <motion.div
                key={pillar.id}
                whileHover={{ y: -8 }}
                className="card p-8 flex flex-col items-center text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-brand-sage/10 text-brand-sage flex items-center justify-center">
                  {ICON_MAP[pillar.icon]}
                </div>
                <h3 className="text-xl serif font-bold">{pillar.title}</h3>
                <p className="text-sm text-brand-earth/60 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Visual Strategy Guide (Since Gen failed, we guide) */}
        <section className="card bg-brand-sage/5 border-dashed border-brand-sage p-12 space-y-8">
          <div className="flex items-center gap-4 text-brand-sage">
            <Info className="w-8 h-8" />
            <h2 className="text-3xl serif font-bold text-brand-earth">Directives Visuelles</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="aspect-[4/5] rounded-2xl bg-brand-sage/20 overflow-hidden relative group">
                <img 
                  src="https://picsum.photos/seed/aciah1/800/1000" 
                  alt="Style Humain" 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/90 backdrop-blur rounded-xl text-xs font-medium">
                  IMAGE TYPE : Portrait d'un bénéficiaire souriant devant un ordinateur. Lumière chaude et naturelle.
                </div>
              </div>
              <h4 className="font-bold">L'Humain avant tout</h4>
            </div>
            <div className="space-y-4">
              <div className="aspect-[4/5] rounded-2xl bg-brand-sage/20 overflow-hidden relative group">
                <img 
                  src="https://picsum.photos/seed/aciah2/800/1000" 
                  alt="Style Tech" 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/90 backdrop-blur rounded-xl text-xs font-medium">
                  IMAGE TYPE : Gros plan sur l'interface Linux adaptée avec de grandes icônes colorées.
                </div>
              </div>
              <h4 className="font-bold">Accessibilité Visible</h4>
            </div>
            <div className="space-y-4">
              <div className="aspect-[4/5] rounded-2xl bg-brand-sage/20 overflow-hidden relative group">
                <img 
                  src="https://picsum.photos/seed/aciah3/800/1000" 
                  alt="Style Communauté" 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/90 backdrop-blur rounded-xl text-xs font-medium">
                  IMAGE TYPE : Mains diverses s'entraidant sur un clavier ou une tablette. Symbole d'unité.
                </div>
              </div>
              <h4 className="font-bold">Unité Locale</h4>
            </div>
          </div>
        </section>

        {/* Content Calendar */}
        <section className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl serif font-bold">Calendrier de Publications</h2>
              <p className="text-brand-earth/60 italicserif">Sélection des publications types du planning 2026</p>
            </div>
            <div className="flex gap-4">
               <div className="flex items-center gap-2 px-4 py-2 bg-brand-sage/10 rounded-xl text-brand-sage text-sm font-medium">
                 <Linkedin className="w-4 h-4" /> 2 / semaine
               </div>
               <div className="flex items-center gap-2 px-4 py-2 bg-brand-sage/10 rounded-xl text-brand-sage text-sm font-medium">
                 <Facebook className="w-4 h-4" /> 3 / semaine
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PUBLICATIONS.map((post) => (
              <motion.div
                key={post.id}
                layoutId={`post-${post.id}`}
                onClick={() => setSelectedPost(post)}
                className="card group cursor-pointer hover:shadow-xl hover:border-brand-sage/30"
              >
                <div className="relative aspect-video bg-gray-100 overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/post${post.id}/800/450`} 
                    alt={post.title} 
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur text-[10px] uppercase font-bold tracking-widest text-brand-sage">
                      Piller {post.pillarId}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4 h-10 w-10 bg-brand-cream rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                    <Maximize2 className="w-5 h-5 text-brand-sage" />
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-mono opacity-50">
                      {post.platform === 'LinkedIn' ? <Linkedin className="w-3 h-3" /> : <Facebook className="w-3 h-3" />}
                      <span>Publication {post.id}</span>
                    </div>
                  </div>
                  <h3 className="text-xl serif font-bold group-hover:text-brand-sage transition-colors">{post.title}</h3>
                  <p className="text-sm text-brand-earth/70 line-clamp-2 leading-relaxed">
                    {post.content}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-brand-sage font-bold uppercase tracking-wider">
                    Voir la prévisualisation <ChevronRight className="w-3 h-3" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* Post Modal Preview */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-brand-earth/80 backdrop-blur-sm"
            onClick={() => setSelectedPost(null)}
          >
            <motion.div
              layoutId={`post-${selectedPost.id}`}
              className="bg-brand-cream rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
              onClick={e => e.stopPropagation()}
            >
              <div className="md:w-1/2 aspect-square md:aspect-auto bg-gray-200 relative">
                <img 
                  src={`https://picsum.photos/seed/post${selectedPost.id}/1200/1200`} 
                  alt={selectedPost.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-bottom p-8">
                  <div className="text-white space-y-2">
                    <span className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-70">Suggested Visual</span>
                    <p className="text-sm italic">Focus: "{STRATEGY.pillars.find(p => p.id === selectedPost.pillarId)?.title}"</p>
                  </div>
                </div>
              </div>
              <div className="md:w-1/2 p-12 flex flex-col justify-between">
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {selectedPost.platform === 'LinkedIn' ? <Linkedin className="w-6 h-6 text-blue-600" /> : <Facebook className="w-6 h-6 text-blue-500" />}
                      <span className="font-bold text-brand-earth/40">Preview {selectedPost.platform}</span>
                    </div>
                    <button 
                      onClick={() => setSelectedPost(null)}
                      className="text-brand-earth/40 hover:text-brand-earth"
                    >
                      Fermer
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <h2 className="text-4xl serif font-bold leading-tight">{selectedPost.title}</h2>
                    <div className="p-6 bg-white rounded-2xl border border-brand-sage/20 relative">
                      <p className="text-lg leading-relaxed italic text-brand-earth/90">
                        "{selectedPost.content}"
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs uppercase tracking-widest text-brand-sage font-bold">Conseils de Rédaction</h4>
                    <ul className="text-sm space-y-2 text-brand-earth/60">
                      <li>• Utiliser des emojis cohérents</li>
                      <li>• Taguer les partenaires mentionnés</li>
                      <li>• Lien vers : aciah.fr/accessibilite</li>
                    </ul>
                  </div>
                </div>

                <div className="pt-12 flex gap-4">
                   <button className="flex-1 bg-brand-sage text-white py-4 rounded-xl font-bold hover:bg-brand-sage/90 transition-colors flex items-center justify-center gap-2">
                     <Calendar className="w-4 h-4" /> Programmer
                   </button>
                   <button className="px-6 py-4 border border-brand-earth/10 rounded-xl hover:bg-brand-earth/5 transition-colors">
                     Copy
                   </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="mt-40 border-t border-brand-sage/20 py-20 px-6 text-center space-y-6">
        <h2 className="text-4xl serif font-bold">ACIAH</h2>
        <p className="text-brand-earth/40 max-w-md mx-auto">
          Pour une autonomie numérique partagée et solidaire.
        </p>
        <div className="flex justify-center gap-8 pt-6">
          <a href="#" className="text-brand-earth/40 hover:text-brand-sage transition-colors"><Linkedin /></a>
          <a href="#" className="text-brand-earth/40 hover:text-brand-sage transition-colors"><Facebook /></a>
          <a href="#" className="text-brand-earth/40 hover:text-brand-sage transition-colors"><ExternalLink /></a>
        </div>
      </footer>
    </div>
  );
}

