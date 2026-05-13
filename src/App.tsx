import { useState, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Palette, 
  MessageSquare, 
  ShoppingBag, 
  Globe, 
  Send,
  Heart,
  Store,
  GraduationCap,
  Users,
  Tag,
  Star,
  Zap,
  CheckCircle2,
  X
} from 'lucide-react';
import { PixelAvatar } from './components/world/PixelAvatar';
import { SchoolScene } from './components/world/SchoolScene';
import { MAJORS, HAIR_STYLES, OUTFITS, GENDERS, HAIR_COLORS, BODY_COLORS, MBTI_TYPES } from './constants';
import { Player } from './components/world/Player';
import { cn } from './lib/utils';

type AppStep = 'landing' | 'customize' | 'world' | 'persona';

export default function App() {
  const { t, i18n } = useTranslation();
  const [step, setStep] = useState<AppStep>('landing');
  const [username, setUsername] = useState('');
  
  // Persona State
  const [mbti, setMbti] = useState('None');
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');
  
  // Avatar Selection State
  const [avatar, setAvatar] = useState({
    hair: HAIR_STYLES[0].id,
    hairColor: HAIR_COLORS[0].value,
    outfit: OUTFITS[0].id,
    outfitColor: BODY_COLORS[0].value,
    major: MAJORS[0].id,
    gender: GENDERS[0].id,
  });

  const [messages, setMessages] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [targetPosition, setTargetPosition] = useState<[number, number, number] | null>(null);

  const toggleLanguage = () => {
    const next = i18n.language === 'en' ? 'zh' : i18n.language === 'zh' ? 'ko' : 'en';
    i18n.changeLanguage(next);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    setMessages([...messages, { text: inputValue, sender: 'me', time: new Date().toLocaleTimeString() }]);
    setInputValue('');
  };

  const addSkill = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      if (!skills.includes(skillInput.trim())) {
        setSkills([...skills, skillInput.trim()]);
      }
      setSkillInput('');
      e.preventDefault();
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  const [tradeOpen, setTradeOpen] = useState(false);

  return (
    <div className="h-screen w-full bg-[#f0f9ff] font-sans text-slate-800 overflow-hidden relative">
      {/* Trade Modal */}
      <AnimatePresence>
        {tradeOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[60] bg-black/40 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden border-4 border-white"
            >
              <div className="bg-orange-500 p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <ShoppingBag size={24} />
                  <h3 className="text-2xl font-black">{t('trade')}</h3>
                </div>
                <button onClick={() => setTradeOpen(false)} className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors cursor-pointer capitalize">
                  close
                </button>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-slate-100 rounded-2xl mb-2 flex items-center justify-center border-2 border-slate-200">
                      <User className="text-slate-400" />
                    </div>
                    <p className="font-bold text-sm">{username}</p>
                  </div>
                  <div className="text-orange-500 font-black text-xl animate-pulse">
                    &lt; ⇄ &gt;
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-slate-100 rounded-2xl mb-2 flex items-center justify-center border-2 border-slate-200">
                      <User className="text-slate-400" />
                    </div>
                    <p className="font-bold text-sm">PixelFriend_02</p>
                  </div>
                </div>
                
                <div className="bg-slate-50 rounded-2xl p-4 border-2 border-slate-100">
                   <p className="text-center text-slate-500 font-bold mb-4 uppercase text-xs tracking-widest">Select Items to Trade</p>
                   <div className="grid grid-cols-4 gap-2">
                     {[1,2,3,4].map(i => (
                       <div key={i} className="aspect-square bg-white rounded-xl border-2 border-slate-100 shadow-sm flex items-center justify-center hover:border-orange-200 cursor-pointer transition-colors">
                         <Store size={20} className="text-slate-300" />
                       </div>
                     ))}
                   </div>
                </div>

                <button 
                   onClick={() => setTradeOpen(false)}
                   className="w-full mt-6 py-4 rounded-2xl bg-orange-500 text-white font-black text-lg shadow-lg shadow-orange-100 hover:bg-orange-600 transition-all"
                >
                  Confirm Trade
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Decor */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-pink-400 rounded-full blur-3xl" />
      </div>

      {/* Language Switcher */}
      <button 
        onClick={toggleLanguage}
        className="absolute top-4 right-4 z-50 flex items-center gap-2 bg-white/80 backdrop-blur-sm border-2 border-primary/20 px-3 py-1.5 rounded-full shadow-sm hover:bg-white transition-all cursor-pointer"
      >
        <Globe size={16} />
        <span className="text-sm font-bold uppercase">{i18n.language}</span>
      </button>

      <AnimatePresence mode="wait">
        {step === 'landing' && (
          <motion.div 
            key="landing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="h-full flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="mb-8 relative">
              <motion.div 
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <div className="bg-white p-6 rounded-3xl shadow-xl border-4 border-blue-500 inline-block">
                   <div className="w-32 h-32 flex items-center justify-center bg-blue-50 rounded-2xl">
                      <GraduationCap size={64} className="text-blue-500" />
                   </div>
                </div>
              </motion.div>
              <div className="absolute -top-2 -right-2 bg-pink-500 text-white p-2 rounded-full shadow-lg">
                <Heart size={20} fill="currentColor" />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight text-blue-900">
              {t('app_name')}
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-md mx-auto">
              {t('description', 'Join our cute pixelated metaverse campus!')}
            </p>

            <div className="space-y-4 w-full max-w-sm">
              <input 
                type="text" 
                placeholder={t('username')}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl border-4 border-slate-200 focus:border-blue-500 outline-none transition-all text-lg font-medium shadow-inner bg-white"
              />
              <button 
                disabled={!username}
                onClick={() => setStep('customize')}
                className="w-full py-4 rounded-2xl bg-blue-600 text-white text-xl font-black shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-50 disabled:grayscale cursor-pointer"
              >
                {t('create_avatar')}
              </button>
            </div>
          </motion.div>
        )}

        {step === 'customize' && (
          <motion.div 
            key="customize"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full flex flex-col md:flex-row p-4 md:p-8 gap-8"
          >
            {/* Avatar Preview */}
            <div className="flex-1 bg-white/50 backdrop-blur-md rounded-[2.5rem] border-4 border-white shadow-2xl relative overflow-hidden flex flex-col">
              <div className="p-6 flex items-center justify-between">
                <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
                  <Palette className="text-pink-500" />
                  {t('customize')}
                </h2>
                <div className="px-4 py-1 bg-blue-100 text-blue-600 rounded-full font-bold text-sm">
                  {username}
                </div>
              </div>
              
              <div className="flex-1 relative cursor-move">
                <Canvas shadows>
                  <PerspectiveCamera makeDefault position={[0, 1.5, 4]} fov={40} />
                  <OrbitControls enableZoom={false} minPolarAngle={Math.PI/3} maxPolarAngle={Math.PI/2} />
                  <ambientLight intensity={0.7} />
                  <pointLight position={[5, 5, 5]} intensity={1} />
                  <PixelAvatar 
                    hairId={avatar.hair} 
                    hairColor={avatar.hairColor}
                    outfitId={avatar.outfit} 
                    outfitColor={avatar.outfitColor}
                    majorId={avatar.major} 
                  />
                  <mesh rotation-x={-Math.PI / 2} position-y={-0.2} receiveShadow>
                    <circleGeometry args={[1.5, 32]} />
                    <meshStandardMaterial color="#eeeeee" />
                  </mesh>
                </Canvas>
              </div>
            </div>

            {/* Controls */}
            <div className="w-full md:w-[400px] flex flex-col gap-4">
              <div className="flex-1 overflow-y-auto pr-2 space-y-6">
                
                {/* Major */}
                <div>
                  <label className="text-sm font-black uppercase text-slate-500 mb-3 block px-2">
                    {t('major')} / 专业
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {MAJORS.map(m => (
                      <button 
                        key={m.id}
                        onClick={() => setAvatar({...avatar, major: m.id})}
                        className={cn(
                          "aspect-square rounded-2xl flex items-center justify-center transition-all border-4",
                          avatar.major === m.id ? "border-blue-500 scale-110 shadow-lg" : "border-transparent bg-white hover:bg-slate-50"
                        )}
                        style={{ color: m.color }}
                      >
                        <Store size={24} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* MBTI */}
                <div>
                  <label className="text-sm font-black uppercase text-slate-500 mb-3 block px-2">
                    MBTI
                  </label>
                  <select 
                    value={mbti}
                    onChange={(e) => setMbti(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-4 border-slate-100 focus:border-blue-500 outline-none transition-all bg-white font-bold"
                  >
                    {MBTI_TYPES.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {/* Skills */}
                <div>
                  <label className="text-sm font-black uppercase text-slate-500 mb-3 block px-2">
                    Skills / 技能标签
                  </label>
                  <div className="space-y-3">
                    <input 
                      type="text" 
                      placeholder="Type skill and press Enter..."
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={addSkill}
                      className="w-full px-4 py-3 rounded-xl border-4 border-slate-100 focus:border-blue-500 outline-none transition-all bg-white font-medium"
                    />
                    <div className="flex flex-wrap gap-2">
                      {skills.map(skill => (
                        <span 
                          key={skill}
                          className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold flex items-center gap-1 border border-blue-100"
                        >
                          {skill}
                          <X 
                            size={12} 
                            className="cursor-pointer hover:text-blue-800" 
                            onClick={() => removeSkill(skill)}
                          />
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Gender */}
                <div>
                  <label className="text-sm font-black uppercase text-slate-500 mb-3 block px-2">
                    {t('gender')}
                  </label>
                  <div className="flex gap-2">
                    {GENDERS.map(g => (
                      <button 
                        key={g.id}
                        onClick={() => setAvatar({...avatar, gender: g.id})}
                        className={cn(
                          "flex-1 py-3 rounded-2xl font-bold transition-all border-4 bg-white",
                          avatar.gender === g.id ? "border-blue-500 text-blue-600 shadow-md" : "border-slate-100 text-slate-400 hover:border-slate-200"
                        )}
                      >
                        {t(g.id)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hair */}
                <div>
                  <label className="text-sm font-black uppercase text-slate-500 mb-3 block px-2">
                    {t('hair')}
                  </label>
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    {HAIR_STYLES.map(h => (
                      <button 
                        key={h.id}
                        onClick={() => setAvatar({...avatar, hair: h.id})}
                        className={cn(
                          "px-4 py-2 rounded-xl font-bold transition-all border-4 bg-white text-sm",
                          avatar.hair === h.id ? "border-blue-500 text-blue-600 shadow-md" : "border-slate-100 text-slate-400"
                        )}
                      >
                        {t(h.id)}
                      </button>
                    ))}
                  </div>
                  <label className="text-[10px] font-black uppercase text-slate-400 mt-2 mb-1 block px-2">
                    {t('hair_color')}
                  </label>
                  <div className="flex gap-2 flex-wrap px-2">
                    {HAIR_COLORS.map(c => (
                      <button 
                         key={c.id}
                         onClick={() => setAvatar({...avatar, hairColor: c.value})}
                         className={cn(
                           "w-8 h-8 rounded-full border-2",
                           avatar.hairColor === c.value ? "border-blue-500 scale-125" : "border-white"
                         )}
                         style={{ backgroundColor: c.value }}
                      />
                    ))}
                  </div>
                </div>

                {/* Outfit */}
                <div>
                  <label className="text-sm font-black uppercase text-slate-500 mb-3 block px-2">
                    {t('outfit')}
                  </label>
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    {OUTFITS.map(o => (
                      <button 
                        key={o.id}
                        onClick={() => setAvatar({...avatar, outfit: o.id})}
                        className={cn(
                          "px-4 py-2 rounded-xl font-bold transition-all border-4 bg-white text-sm",
                          avatar.outfit === o.id ? "border-blue-500 text-blue-600 shadow-md" : "border-slate-100 text-slate-400"
                        )}
                      >
                        {t(o.id)}
                      </button>
                    ))}
                  </div>
                  <label className="text-[10px] font-black uppercase text-slate-400 mt-2 mb-1 block px-2">
                    {t('body_color')}
                  </label>
                  <div className="flex gap-2 flex-wrap px-2">
                    {BODY_COLORS.map(c => (
                      <button 
                         key={c.id}
                         onClick={() => setAvatar({...avatar, outfitColor: c.value})}
                         className={cn(
                           "w-8 h-8 rounded-full border-2",
                           avatar.outfitColor === c.value ? "border-blue-500 scale-125" : "border-white"
                         )}
                         style={{ backgroundColor: c.value }}
                      />
                    ))}
                  </div>
                </div>

              </div>

              <button 
                onClick={() => setStep('persona')}
                className="w-full py-5 rounded-[2rem] bg-blue-600 text-white text-2xl font-black shadow-xl shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all cursor-pointer"
              >
                生成人物设定卡
              </button>
            </div>
          </motion.div>
        )}

        {step === 'persona' && (
          <motion.div 
            key="persona"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-500 to-indigo-600"
          >
            <motion.div 
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              className="bg-white p-8 rounded-[3rem] shadow-2xl max-w-sm w-full relative overflow-hidden border-8 border-white/20 backdrop-blur-sm"
            >
              <div className="absolute top-0 left-0 w-full h-32 bg-blue-50 -z-10" />
              
              {/* Header */}
              <div className="text-center mb-6">
                <div className="w-40 h-40 mx-auto relative group">
                  <div className="absolute inset-0 bg-blue-100 rounded-full scale-110 blur-xl opacity-50 group-hover:opacity-80 transition-opacity" />
                  <div className="h-full w-full relative z-10 cursor-pointer">
                    <Canvas shadows camera={{ position: [0, 1.2, 3], fov: 40 }}>
                      <ambientLight intensity={0.8} />
                      <pointLight position={[5, 5, 5]} intensity={1} />
                      <PixelAvatar 
                        hairId={avatar.hair} 
                        hairColor={avatar.hairColor}
                        outfitId={avatar.outfit} 
                        outfitColor={avatar.outfitColor}
                        majorId={avatar.major} 
                      />
                    </Canvas>
                  </div>
                </div>
                <h2 className="text-3xl font-black text-slate-800 mt-4 tracking-tight">{username || 'Anonymous'}</h2>
                <div className="flex justify-center gap-2 mt-2">
                  <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-black uppercase tracking-widest">
                    {t(`majors.${avatar.major}`)}
                  </span>
                  {mbti !== 'None' && (
                    <span className="px-3 py-1 bg-pink-500 text-white rounded-full text-xs font-black">
                      {mbti}
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 mt-4 font-medium italic">
                  "Ready to explore the PixelSchool Metaverse."
                </p>
              </div>

              {/* Stats/Skills */}
              <div className="space-y-4">
                <div className="flex items-center justify-between text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] px-2">
                  <div className="flex items-center gap-2">
                    <Star size={12} className="text-yellow-400" />
                    Skill Tags
                  </div>
                  <div className="flex gap-1">
                    <Zap size={10} className="text-blue-400" />
                    LV.1
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 min-h-[4rem]">
                  {skills.length > 0 ? (
                    skills.map(skill => (
                      <motion.span 
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="px-4 py-2 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-bold text-slate-700 shadow-sm"
                      >
                        #{skill}
                      </motion.span>
                    ))
                  ) : (
                    <p className="text-slate-300 italic text-sm text-center w-full py-4">No skills added yet</p>
                  )}
                </div>

                <div className="pt-4 border-t-2 border-slate-50 flex justify-between items-center px-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                        <User size={16} className="text-slate-400 m-1.5" />
                      </div>
                    ))}
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Citizen ID: #{Math.floor(Math.random() * 9000) + 1000}
                  </div>
                </div>
              </div>

              {/* Verified Badge */}
              <div className="absolute top-4 right-4 text-blue-500">
                <CheckCircle2 fill="white" size={24} />
              </div>
            </motion.div>

            <div className="flex gap-4 mt-8">
              <button 
                onClick={() => setStep('customize')}
                className="px-8 py-4 rounded-2xl bg-white/20 text-white font-bold backdrop-blur-md hover:bg-white/30 transition-all cursor-pointer"
              >
                返回修改
              </button>
              <button 
                onClick={() => setStep('world')}
                className="px-8 py-4 rounded-2xl bg-white text-blue-600 font-black shadow-xl hover:scale-105 transition-all cursor-pointer"
              >
                进入元宇宙 →
              </button>
            </div>
          </motion.div>
        )}

        {step === 'world' && (
          <motion.div 
            key="world"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full relative flex flex-col md:flex-row"
          >
            {/* World Canvas */}
            <div className="flex-1 relative">
              <Canvas shadows>
                <PerspectiveCamera makeDefault position={[10, 10, 10]} fov={50} />
                <OrbitControls 
                  makeDefault 
                  minDistance={5} 
                  maxDistance={30} 
                  maxPolarAngle={Math.PI / 2.1}
                />
                <SchoolScene onGroundClick={(point) => setTargetPosition(point)} />
                
                {/* Me */}
                <Player 
                  avatar={avatar} 
                  username={username} 
                  targetPosition={targetPosition}
                  onPositionUpdate={() => {}} 
                />
                
                {/* Simulated Others */}
                <PixelAvatar position={[5, 0, 5]} hairId="bob" outfitId="casual" majorId="art" />
                <PixelAvatar position={[-3, 0, 2]} hairId="long" outfitId="aesthetic" majorId="music" />
              </Canvas>

              {/* HUD / Overlay */}
              <div className="absolute bottom-6 left-6 flex gap-4">
                <button className="bg-white/90 p-4 rounded-3xl shadow-lg hover:scale-110 transition-transform cursor-pointer border-2 border-slate-100">
                  <Users className="text-blue-500" />
                </button>
                <button 
                  onClick={() => setTradeOpen(true)}
                  className="bg-white/90 p-4 rounded-3xl shadow-lg hover:scale-110 transition-transform cursor-pointer border-2 border-slate-100"
                >
                  <ShoppingBag className="text-orange-500" />
                </button>
              </div>

               <div className="absolute top-6 left-6 bg-white/80 p-4 rounded-3xl border-2 border-white shadow-lg backdrop-blur-md">
                 <div className="flex items-center gap-3">
                   <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center border-2 border-blue-200">
                      <User size={24} className="text-blue-600" />
                   </div>
                   <div>
                     <p className="font-black text-slate-800">{username}</p>
                     <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{t(`majors.${avatar.major}`)}</p>
                   </div>
                 </div>
               </div>
            </div>

            {/* Chat Sidebar */}
            <div className="w-full md:w-[350px] bg-white border-l-4 border-slate-100 flex flex-col h-[400px] md:h-full">
              <div className="p-6 border-bottom border-slate-100 flex items-center gap-3">
                  <MessageSquare className="text-blue-600" size={20} />
                  <h3 className="font-black text-lg">{t('chat')}</h3>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 shadow-inner">
                {messages.length === 0 && (
                  <div className="text-center py-10 opacity-30">
                    <MessageSquare size={48} className="mx-auto mb-2" />
                    <p className="text-sm font-bold">No messages yet</p>
                  </div>
                )}
                {messages.map((m, idx) => (
                  <div key={idx} className={cn("max-w-[80%] p-3 rounded-2xl", m.sender === 'me' ? "bg-blue-600 text-white ml-auto" : "bg-white")}>
                    <p className="text-sm">{m.text}</p>
                    <p className="text-[10px] mt-1 opacity-50 text-right font-mono">{m.time}</p>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-white border-t-4 border-slate-50">
                 <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder={t('type_message')}
                      className="flex-1 bg-slate-100 px-4 py-3 rounded-xl outline-none focus:ring-2 ring-blue-200 text-sm"
                    />
                    <button 
                      onClick={handleSendMessage}
                      className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition-colors cursor-pointer"
                    >
                      <Send size={18} />
                    </button>
                 </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
