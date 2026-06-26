/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  BookOpen, 
  Shield, 
  Heart, 
  Sparkles, 
  Swords, 
  Quote, 
  ShieldAlert, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Star, 
  Mail, 
  User, 
  Phone, 
  Award, 
  Lock, 
  Calendar, 
  ShoppingCart, 
  TrendingUp, 
  Plus, 
  Sparkle,
  X,
  Volume2
} from 'lucide-react';

import { QUESTIONS, JOURNEY_STEPS, RESULTS, SPECIAL_OFFER, REFLECTION_QUOTE, TESTIMONIALS } from './data';
import { JourneyStep, LeadData, QuizResult } from './types';
import { TestimonialCarousel } from './components/TestimonialCarousel';

// Importing generated assets
import spiritualPrayerImg from './assets/images/spiritual_prayer_1782489884982.jpg';
import quizSuccessImg from './assets/images/quiz_success_1782489900850.jpg';

export default function App() {
  // App states: 'intro' | 'journey' | 'loading' | 'lead_form' | 'result'
  const [appState, setAppState] = useState<'intro' | 'journey' | 'loading' | 'lead_form' | 'result'>('intro');
  
  // Journey index (0 to 19 for our 20 steps)
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  
  // Answers state: Map of questionId to chosen option index
  const [answers, setAnswers] = useState<Record<number, number>>({});
  
  // Lead form inputs
  const [nome, setNome] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [whatsapp, setWhatsapp] = useState<string>('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  
  // Score calculations
  const [finalScore, setFinalScore] = useState<number>(0);
  const [pilarScores, setPilarScores] = useState({
    motivacao: 0,
    disciplina: 0,
    comunhao: 0,
    expectativa: 0
  });
  const [resultProfile, setResultProfile] = useState<QuizResult | null>(null);

  // Loading screen states
  const [loadingProgress, setLoadingProgress] = useState<number>(0);
  const [loadingText, setLoadingText] = useState<string>('Analisando sua vida de oração...');

  // Modal of successful purchase / registration
  const [showCheckoutModal, setShowCheckoutModal] = useState<boolean>(false);

  // Countdown state: starts at 15 minutes (900 seconds)
  const [secondsLeft, setSecondsLeft] = useState<number>(900);

  useEffect(() => {
    if (appState !== 'result') return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          return 900; // auto-restarts to 15:00
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [appState]);

  const formatCountdown = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Auto-scrolling up on screen transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [appState, currentStepIndex]);

  // Loading Text rotators mapping
  useEffect(() => {
    if (appState !== 'loading') return;

    setLoadingProgress(0);
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        const next = prev + 1.25; // around 4 seconds to reach 100%
        if (next >= 100) {
          clearInterval(interval);
          setAppState('lead_form');
          return 100;
        }

        // Adjust loading texts based on percentage
        if (next < 15) {
          setLoadingText("Analisando sua vida de oração...");
        } else if (next < 33) {
          setLoadingText("Avaliando sua rede de comunhão...");
        } else if (next < 50) {
          setLoadingText("Calculando seu nível de fé ativa...");
        } else if (next < 66) {
          setLoadingText("Mapeando seus desafios de disciplina...");
        } else if (next < 83) {
          setLoadingText("Consolidando seu diagnóstico espiritual...");
        } else {
          setLoadingText("Preparando seu Plano Personalizado dos 21 Dias...");
        }

        return next;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [appState]);

  // Format WhatsApp input reactively: (XX) XXXXX-XXXX
  const handleWhatsappChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const digits = value.replace(/\D/g, '');
    let formatted = digits;
    if (digits.length > 2) {
      formatted = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    }
    if (digits.length > 7) {
      formatted = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
    }
    setWhatsapp(formatted);
  };

  // Start the quiz
  const startQuiz = () => {
    setAppState('journey');
    setCurrentStepIndex(0);
    setAnswers({});
  };

  // Move back in journey
  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    } else {
      setAppState('intro');
    }
  };

  // Store option selection
  const handleOptionSelect = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    
    // Smooth auto-advance on multiple choice options selection
    setTimeout(() => {
      if (currentStepIndex < JOURNEY_STEPS.length - 1) {
        setCurrentStepIndex(currentStepIndex + 1);
      }
    }, 300);
  };

  // Advance on informational screens
  const handleNextStep = () => {
    if (currentStepIndex < JOURNEY_STEPS.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      // Last step clicked (preview step) -> triggers loading
      setAppState('loading');
    }
  };

  // Handle lead submission
  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!nome.trim()) {
      errors.nome = "Por favor, digite seu nome completo.";
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email)) {
      errors.email = "Por favor, insira um e-mail válido.";
    }

    const rawPhone = whatsapp.replace(/\D/g, '');
    if (rawPhone.length < 10) {
      errors.whatsapp = "Por favor, insira um número de WhatsApp válido.";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});

    // Calculate score
    let totalScore = 0;
    const pScores = {
      motivacao: 0,
      disciplina: 0,
      comunhao: 0,
      expectativa: 0
    };

    QUESTIONS.forEach((q) => {
      const answeredIdx = answers[q.id];
      if (answeredIdx !== undefined) {
        const weight = q.optionWeights[answeredIdx];
        totalScore += weight;
        pScores[q.category] += weight;
      }
    });

    setFinalScore(totalScore);
    setPilarScores(pScores);

    // Get matching result
    const matchedProfile = RESULTS.find(r => totalScore >= r.scoreMin && totalScore <= r.scoreMax) || RESULTS[1];
    setResultProfile(matchedProfile);

    // Save lead locally to localStorage as requested: 'jejum_daniel_leads'
    const newLead: LeadData = {
      nome,
      email,
      whatsapp,
      score: totalScore,
      timestamp: new Date().toISOString(),
      pilarScores: pScores
    };

    try {
      const existingLeads = localStorage.getItem('jejum_daniel_leads');
      const leadsArray = existingLeads ? JSON.parse(existingLeads) : [];
      leadsArray.push(newLead);
      localStorage.setItem('jejum_daniel_leads', JSON.stringify(leadsArray));
    } catch (e) {
      console.error("Erro ao salvar lead localmente", e);
    }

    setAppState('result');
  };

  // Render illustrations based on type
  const renderIllustration = (type: string) => {
    const iconSize = 48;
    const iconsMap: Record<string, React.ReactNode> = {
      shield: <Shield size={iconSize} className="text-[#C9A84C]" />,
      book: <BookOpen size={iconSize} className="text-[#C9A84C]" />,
      heart: <Heart size={iconSize} className="text-[#C9A84C]" />,
      cross: <Flame size={iconSize} className="text-[#C9A84C] animate-pulse" />, // beautiful burning flame representing communion
      stars: <Sparkles size={iconSize} className="text-[#C9A84C]" />,
      alert: <ShieldAlert size={iconSize} className="text-[#C9A84C]" />,
      quote: <Quote size={iconSize} className="text-[#C9A84C]" />,
      swords: <Swords size={iconSize} className="text-[#C9A84C]" />,
    };

    return (
      <div id={`illustration-${type}`} className="relative flex items-center justify-center w-24 h-24 mx-auto mb-6">
        {/* Soft glowing gold backdrop */}
        <div className="absolute inset-0 bg-[#C9A84C] opacity-10 rounded-full blur-xl animate-pulse" />
        
        {/* Outer stylized borders */}
        <div className="absolute inset-0 border border-[#C9A84C]/30 rounded-full scale-105" />
        <div className="absolute inset-0 border border-[#6B1E1E]/50 rounded-full scale-95" />
        
        {/* Inside circle */}
        <div className="relative flex items-center justify-center w-20 h-20 bg-[#121b2e] border-2 border-[#C9A84C]/60 rounded-full shadow-lg">
          {iconsMap[type] || <Flame size={iconSize} className="text-[#C9A84C]" />}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFDF5] to-[#FFF3D0] text-[#2C1A00] flex flex-col selection:bg-[#C9A84C] selection:text-[#1A0F00] relative overflow-x-hidden">
      
      {/* Decorative Golden Ambient Lights */}
      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] rounded-full bg-[#C9A84C]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[600px] h-[600px] rounded-full bg-[#F5A623]/10 blur-[150px] pointer-events-none" />

      {/* HEADER */}
      <header className="border-b border-[#C9A84C]/25 bg-[#1A0F00] py-4 sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#C9A84C] rounded-lg border border-[#F5D78E]/30 flex items-center justify-center shadow-md">
              <Flame size={20} className="text-[#1A0F00] fill-[#1A0F00]/20" />
            </div>
            <div>
              <h1 className="font-serif font-bold text-lg text-[#FFFDF5] leading-none tracking-tight">Jejum de Daniel</h1>
              <p className="font-mono text-[10px] text-[#F5D78E] tracking-widest uppercase">Diagnóstico Espiritual</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[10px] text-[#F5D78E] uppercase tracking-wider">✦ Diagnóstico Ativo</span>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-grow max-w-6xl mx-auto px-4 py-8 md:py-12 w-full flex flex-col justify-center relative z-10">
        <AnimatePresence mode="wait">
          
          {/* STATE 1: INTRO SCREEN */}
          {appState === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Column Content */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#C9A84C] border border-[#F5D78E]/30 rounded-full text-[#2C1A00] font-mono text-xs font-black tracking-wider uppercase shadow-sm">
                  <Sparkle size={12} className="fill-[#2C1A00]" />
                  <span>✦ Análise gratuita — Leva apenas 3 minutos</span>
                </div>
                
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#2C1A00] tracking-tight leading-tight font-extrabold">
                  Descubra se Você Está <span className="text-[#C9A84C]">Realmente Pronto</span> para o Jejum de Daniel
                </h1>
                
                <p className="text-[#6B4C1E] text-lg md:text-xl leading-relaxed font-semibold">
                  Responda 11 perguntas estratégicas e receba um diagnóstico espiritual personalizado e um plano de ação estruturado para os seus 21 dias de consagração.
                </p>

                {/* Benefits mini list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-2 text-sm text-[#6B4C1E]">
                  <div className="flex items-center gap-2 font-bold">
                    <Check size={16} className="text-[#C9A84C] stroke-[3]" />
                    <span>Mapeamento de 4 pilares espirituais</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold">
                    <Check size={16} className="text-[#C9A84C] stroke-[3]" />
                    <span>Cálculo de score instantâneo</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold">
                    <Check size={16} className="text-[#C9A84C] stroke-[3]" />
                    <span>Plano de cardápio e devocional</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold">
                    <Check size={16} className="text-[#C9A84C] stroke-[3]" />
                    <span>Citação e apoio da comunidade</span>
                  </div>
                </div>

                <div className="pt-4 space-y-4">
                  <button
                    id="btn-start-quiz"
                    onClick={startQuiz}
                    className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#C9A84C] to-[#F5A623] hover:from-[#F5A623] hover:to-[#C9A84C] text-[#FFFFFF] font-black text-lg rounded-[14px] shadow-[0_6px_20px_rgba(201,168,76,0.4)] hover:shadow-[0_8px_25px_rgba(201,168,76,0.5)] transition-all flex items-center justify-center gap-3 cursor-pointer group shimmer-active"
                  >
                    <span>Quero Descobrir Meu Nível Espiritual</span>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform text-[#FFFFFF]" />
                  </button>
                  
                  <p className="font-mono text-xs text-[#6B4C1E] tracking-wide font-bold">
                    Mais de <span className="text-[#C9A84C] font-extrabold font-sans text-sm">4.200 crentes</span> já fizeram este diagnóstico espiritual
                  </p>
                </div>
              </div>

              {/* Right Column Custom Generated Image */}
              <div className="lg:col-span-5 flex justify-center">
                <div 
                  className="relative p-1.5 bg-[#FFF8E7] border-2 border-[#C9A84C] rounded-2xl max-w-[400px] w-full aspect-square overflow-hidden group shadow-lg"
                  style={{ boxShadow: '0 8px 32px rgba(201,168,76,0.3)' }}
                >
                  <img
                    src={spiritualPrayerImg}
                    alt="Pessoa em oração e jejum com tons dourados"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
                    style={{ border: '3px solid #C9A84C' }}
                  />
                  
                  {/* Decorative golden frame borders */}
                  <div className="absolute top-4 left-4 right-4 bottom-4 border border-[#C9A84C]/45 pointer-events-none rounded-lg z-20" />
                  <div className="absolute bottom-6 left-6 right-6 bg-[#1A0F00]/95 backdrop-blur-md border border-[#C9A84C]/30 p-3 rounded-lg z-20 text-center">
                    <p className="font-serif italic text-xs text-[#FFFDF5]">
                      "Pus o meu coração a entender e a humilhar-me diante de Deus..."
                    </p>
                    <p className="font-mono text-[9px] text-[#C9A84C] mt-1 font-bold">Daniel 10:12</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* STATE 2: JOURNEY STEPS */}
          {appState === 'journey' && (
            <motion.div
              key="journey"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="max-w-2xl mx-auto w-full"
            >
              {/* Top Navigation & Progress */}
              <div className="flex items-center justify-between gap-4 mb-6">
                <button
                  onClick={handleBack}
                  className="flex items-center gap-2 text-sm text-[#6B4C1E] hover:text-[#2C1A00] transition-colors py-2 cursor-pointer font-bold"
                >
                  <ArrowLeft size={16} className="text-[#C9A84C] stroke-[3]" />
                  <span>Voltar</span>
                </button>
                <div className="font-mono text-xs text-[#6B4C1E] font-bold">
                  Etapa <span className="text-[#C9A84C] font-black">{currentStepIndex + 1}</span> de <span className="text-[#2C1A00] font-black">{JOURNEY_STEPS.length}</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 bg-[#F5D78E] rounded-full overflow-hidden mb-8 border border-[#C9A84C]/30 shadow-inner">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#C9A84C] to-[#F5A623]"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentStepIndex + 1) / JOURNEY_STEPS.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Step Render logic */}
              {(() => {
                const step: JourneyStep = JOURNEY_STEPS[currentStepIndex];
                
                // TYPE A: QUESTION STEP
                if (step.type === 'question' && step.questionId !== undefined) {
                  const question = QUESTIONS.find(q => q.id === step.questionId)!;
                  const currentAnswer = answers[question.id];
                  
                  // Translate Category IDs to elegant titles
                  const categoryTitles: Record<string, string> = {
                    motivacao: "Pilar I: Intenção & Motivação",
                    disciplina: "Pilar II: Disciplina & Preparação",
                    comunhao: "Pilar III: Comunhão & Apoio",
                    expectativa: "Pilar IV: Fé & Expectativa"
                  };

                  // Let's get an icon based on category
                  const getCategoryIcon = (cat: string) => {
                    const iconSize = 20;
                    if (cat === 'motivacao') return <Flame size={iconSize} className="text-[#C9A84C] fill-[#C9A84C]/10" />;
                    if (cat === 'disciplina') return <BookOpen size={iconSize} className="text-[#C9A84C]" />;
                    if (cat === 'comunhao') return <Heart size={iconSize} className="text-[#C9A84C]" />;
                    return <Sparkles size={iconSize} className="text-[#C9A84C]" />;
                  };

                  return (
                    <motion.div
                      key={`question-${question.id}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="bg-[#FFFFFF] border-[1.5px] border-[#C9A84C] p-6 sm:p-8 rounded-[18px] shadow-[0_4px_24px_rgba(201,168,76,0.15)] space-y-6 text-[#2C1A00]"
                    >
                      {/* Top Header Row of the Card */}
                      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E8D5A3]/50">
                        {/* Pillar badge with category icon */}
                        <div className="flex items-center gap-2">
                          {getCategoryIcon(question.category)}
                          <span className="font-mono text-xs text-[#C9A84C] uppercase tracking-wider font-extrabold">
                            {categoryTitles[question.category]}
                          </span>
                        </div>

                        {/* Question indicator badge */}
                        <div className="px-3 py-1 bg-[#F5D78E] text-[#2C1A00] font-mono text-xs font-black rounded-full shadow-sm">
                          Questão {question.id}
                        </div>
                      </div>

                      {/* Question Text */}
                      <h2 className="font-serif text-xl sm:text-2xl text-[#2C1A00] tracking-tight leading-snug font-bold">
                        {question.text}
                      </h2>

                      {/* Multiple choice options */}
                      <div className="space-y-3 pt-2">
                        {question.options.map((option, idx) => {
                          const isSelected = currentAnswer === idx;
                          return (
                            <button
                              key={idx}
                              id={`option-${question.id}-${idx}`}
                              onClick={() => handleOptionSelect(question.id, idx)}
                              className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 group ${
                                isSelected
                                  ? 'bg-[#FFF0C8] border-2 border-[#C9A84C] text-[#2C1A00] shadow-[0_2px_12px_rgba(201,168,76,0.25)]'
                                  : 'bg-[#FFF8E7] border-[1.5px] border-[#E8D5A3] text-[#6B4C1E] hover:bg-[#FFF0C8] hover:border-[#C9A84C]'
                              }`}
                            >
                              <div className="flex items-start gap-4">
                                <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs border shrink-0 transition-colors ${
                                  isSelected 
                                    ? 'bg-[#C9A84C] text-[#FFFFFF] border-[#C9A84C] font-black'
                                    : 'bg-[#FFFFFF] text-[#C9A84C] border-[#E8D5A3] font-bold group-hover:border-[#C9A84C]/60'
                                }`}>
                                  {String.fromCharCode(65 + idx)}
                                </span>
                                <span className="leading-relaxed text-sm sm:text-base font-semibold">{option}</span>
                              </div>
                              <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                                isSelected 
                                  ? 'bg-[#C9A84C] border-[#C9A84C]' 
                                  : 'border-[#E8D5A3] group-hover:border-[#C9A84C]/40'
                              }`}>
                                {isSelected && <Check size={12} className="text-[#FFFFFF] stroke-[3]" />}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Next button: visible after selecting an option, styled like CTA global */}
                      {currentAnswer !== undefined && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="pt-4"
                        >
                          <button
                            id={`btn-next-question-${question.id}`}
                            onClick={handleNextStep}
                            className="w-full py-4 bg-gradient-to-r from-[#C9A84C] to-[#F5A623] hover:from-[#F5A623] hover:to-[#C9A84C] text-[#FFFFFF] font-bold text-base sm:text-lg rounded-[14px] shadow-[0_6px_20px_rgba(201,168,76,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer group shimmer-active"
                          >
                            <span>Próxima Etapa</span>
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform text-[#FFFFFF]" />
                          </button>
                        </motion.div>
                      )}
                    </motion.div>
                  );
                }

                // TYPE B: DETAILED STEPS ACCORDING TO SPECIFICATIONS

                // 1. INFORMATION STEP
                if (step.type === 'information') {
                  return (
                    <motion.div
                      key={`step-${step.id}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      className="bg-[#FFF8E7] border-[1.5px] border-[#C9A84C] p-6 sm:p-10 rounded-[18px] shadow-[0_4px_24px_rgba(201,168,76,0.15)] text-center space-y-6"
                    >
                      {/* Illustration Icon */}
                      {step.illustrationType && renderIllustration(step.illustrationType)}

                      {/* Accent text badge */}
                      {step.accentText && (
                        <div className="inline-block px-4 py-1.5 bg-[#C9A84C] text-[#2C1A00] font-mono text-xs font-black tracking-wider rounded-md uppercase">
                          {step.accentText}
                        </div>
                      )}

                      {/* Step Title & Decor */}
                      <div className="space-y-3">
                        <h2 className="font-serif text-3xl sm:text-4xl text-[#2C1A00] tracking-tight leading-tight font-extrabold">
                          {step.title}
                        </h2>
                        {/* Decorator line below title */}
                        <div className="w-[60px] h-[3px] bg-[#C9A84C] mx-auto rounded-full" />
                        
                        {step.subtitle && (
                          <p className="text-[#6B4C1E] text-sm sm:text-base italic font-bold">
                            {step.subtitle}
                          </p>
                        )}
                      </div>

                      {/* Content text */}
                      {step.content && (
                        <div className="max-w-xl mx-auto">
                          <p className="text-[#6B4C1E] leading-relaxed text-sm sm:text-base font-medium whitespace-pre-line text-center">
                            {step.content}
                          </p>
                        </div>
                      )}

                      {/* Action button */}
                      <div className="pt-4 max-w-md mx-auto">
                        <button
                          id={`btn-next-${step.id}`}
                          onClick={handleNextStep}
                          className="w-full py-4.5 bg-gradient-to-r from-[#C9A84C] to-[#F5A623] hover:from-[#F5A623] hover:to-[#C9A84C] text-[#FFFFFF] font-bold text-base sm:text-lg rounded-[14px] shadow-[0_6px_20px_rgba(201,168,76,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer group shimmer-active"
                        >
                          <span>{step.buttonText || "Avançar"}</span>
                          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform text-[#FFFFFF]" />
                        </button>
                      </div>
                    </motion.div>
                  );
                }

                // 2. FEEDBACK STEP
                if (step.type === 'feedback') {
                  return (
                    <motion.div
                      key={`step-${step.id}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="bg-[#FFFFFF] border-[1.5px] border-[#C9A84C] border-l-[5px] border-l-[#C9A84C] p-6 sm:p-10 rounded-[18px] shadow-[0_4px_24px_rgba(201,168,76,0.15)] text-center space-y-6"
                    >
                      {/* Illustration Icon */}
                      {step.illustrationType && renderIllustration(step.illustrationType)}

                      {/* Accent text as requested: texto em caixa #FFF0C8 com borda #C9A84C, border-radius: 8px, padding */}
                      {step.accentText && (
                        <div className="inline-block px-4 py-2 bg-[#FFF0C8] border border-[#C9A84C] text-[#2C1A00] font-mono text-xs font-black tracking-wider rounded-[8px] uppercase">
                          {step.accentText}
                        </div>
                      )}

                      {/* Step Title & Subtitle */}
                      <div className="space-y-2">
                        <h2 className="font-serif text-3xl text-[#2C1A00] tracking-tight leading-tight font-extrabold">
                          {step.title}
                        </h2>
                        {step.subtitle && (
                          <p className="text-[#6B4C1E] text-sm sm:text-base italic font-bold">
                            {step.subtitle}
                          </p>
                        )}
                      </div>

                      {/* Content text */}
                      {step.content && (
                        <div className="max-w-xl mx-auto">
                          <p className="text-[#6B4C1E] leading-relaxed text-sm sm:text-base font-medium whitespace-pre-line text-center">
                            {step.content}
                          </p>
                        </div>
                      )}

                      {/* Action button */}
                      <div className="pt-4 max-w-md mx-auto">
                        <button
                          id={`btn-next-${step.id}`}
                          onClick={handleNextStep}
                          className="w-full py-4.5 bg-gradient-to-r from-[#C9A84C] to-[#F5A623] hover:from-[#F5A623] hover:to-[#C9A84C] text-[#FFFFFF] font-bold text-base sm:text-lg rounded-[14px] shadow-[0_6px_20px_rgba(201,168,76,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer group shimmer-active"
                        >
                          <span>{step.buttonText || "Avançar"}</span>
                          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform text-[#FFFFFF]" />
                        </button>
                      </div>
                    </motion.div>
                  );
                }

                // 3. MILESTONE STEP
                if (step.type === 'milestone') {
                  const percentage = step.id === 'step_mile1' ? '25%' : '50%';
                  return (
                    <motion.div
                      key={`step-${step.id}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="bg-gradient-to-br from-[#FFF8E7] to-[#FFFDF5] border-[1.5px] border-[#C9A84C] p-6 sm:p-10 rounded-[18px] shadow-[0_4px_24px_rgba(201,168,76,0.15)] text-center space-y-6"
                    >
                      {/* Illustration Icon */}
                      {step.illustrationType && renderIllustration(step.illustrationType)}

                      {/* Accent text box */}
                      {step.accentText && (
                        <div className="inline-block px-4 py-1.5 bg-[#FFF0C8]/75 border border-[#C9A84C]/45 text-[#2C1A00] font-mono text-xs font-black rounded-lg uppercase shadow-sm">
                          {step.accentText}
                        </div>
                      )}

                      {/* Title with Celebration Emoji */}
                      <div className="space-y-2">
                        <h2 className="font-serif text-3xl sm:text-4xl text-[#2C1A00] tracking-tight leading-tight font-extrabold">
                          {step.title}
                        </h2>
                        {step.subtitle && (
                          <p className="text-[#6B4C1E] text-sm sm:text-base italic font-bold">
                            {step.subtitle}
                          </p>
                        )}
                      </div>

                      {/* Large prominent progress bar with percentage indicator on top */}
                      <div className="max-w-md mx-auto space-y-2 py-2">
                        <div className="flex items-center justify-between text-xs font-mono font-black text-[#C9A84C]">
                          <span>PROGRESSO DO MAPA</span>
                          <span className="px-2.5 py-0.5 bg-[#C9A84C] text-[#2C1A00] rounded-md shadow-sm">{percentage} CONCLUÍDO</span>
                        </div>
                        <div className="w-full h-3 bg-[#F5D78E] rounded-full overflow-hidden border border-[#C9A84C]/30 shadow-inner">
                          <div 
                            className="bg-gradient-to-r from-[#C9A84C] to-[#F5A623] h-full" 
                            style={{ width: percentage }}
                          />
                        </div>
                      </div>

                      {/* Content text */}
                      {step.content && (
                        <div className="max-w-xl mx-auto">
                          <p className="text-[#6B4C1E] leading-relaxed text-sm sm:text-base font-semibold whitespace-pre-line text-center">
                            {step.content}
                          </p>
                        </div>
                      )}

                      {/* Action button with FAST SHIMMER (1.5s) */}
                      <div className="pt-4 max-w-md mx-auto">
                        <button
                          id={`btn-next-${step.id}`}
                          onClick={handleNextStep}
                          className="w-full py-4.5 bg-gradient-to-r from-[#C9A84C] to-[#F5A623] hover:from-[#F5A623] hover:to-[#C9A84C] text-[#FFFFFF] font-bold text-base sm:text-lg rounded-[14px] shadow-[0_6px_20px_rgba(201,168,76,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer group shimmer-active-fast"
                        >
                          <span>{step.buttonText || "Avançar"}</span>
                          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform text-[#FFFFFF]" />
                        </button>
                      </div>
                    </motion.div>
                  );
                }

                // 4. INTERSTITIAL (CITAÇÃO BÍBLICA)
                if (step.type === 'interstitial') {
                  return (
                    <motion.div
                      key={`step-${step.id}`}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="bg-[#1A0F00] border-2 border-[#C9A84C] p-6 sm:p-12 rounded-[18px] shadow-2xl relative overflow-hidden text-center space-y-6"
                    >
                      {/* Decorative huge gold quotes behind */}
                      <div className="absolute top-4 left-6 text-[#C9A84C]/15 font-serif text-[120px] leading-none pointer-events-none select-none">
                        “
                      </div>
                      <div className="absolute bottom-4 right-6 text-[#C9A84C]/15 font-serif text-[120px] leading-none pointer-events-none select-none">
                        ”
                      </div>

                      {/* Accent Text */}
                      {step.accentText && (
                        <div className="font-mono text-xs text-[#C9A84C] tracking-widest uppercase mb-1 font-black">
                          ✦ {step.accentText} ✦
                        </div>
                      )}

                      {/* The Quote Author / Bible Verse Source with line separators */}
                      <div className="flex items-center justify-center gap-4 max-w-md mx-auto">
                        <div className="h-[1px] bg-[#C9A84C]/50 flex-grow" />
                        <span className="font-mono text-xs text-[#C9A84C] font-black uppercase tracking-widest shrink-0">
                          {step.quoteAuthor || step.subtitle || "PALAVRA SAGRADA"}
                        </span>
                        <div className="h-[1px] bg-[#C9A84C]/50 flex-grow" />
                      </div>

                      {/* Quote Text */}
                      {step.content && (
                        <div className="max-w-xl mx-auto py-2">
                          <blockquote className="font-serif italic text-lg sm:text-2xl text-[#F5D78E] leading-relaxed">
                            {step.content}
                          </blockquote>
                        </div>
                      )}

                      {/* Supporting description */}
                      {step.title && (
                        <p className="text-[#A07840] text-xs sm:text-sm font-semibold max-w-md mx-auto leading-relaxed">
                          {step.title}
                        </p>
                      )}

                      {/* Inverted styled button: fundo branco com texto #2C1A00 bold, hover em dourado */}
                      <div className="pt-6 max-w-md mx-auto relative z-10">
                        <button
                          id={`btn-next-${step.id}`}
                          onClick={handleNextStep}
                          className="w-full py-4 bg-[#FFFDF5] hover:bg-[#F5D78E] text-[#2C1A00] font-black text-base sm:text-lg rounded-[14px] transition-all flex items-center justify-center gap-2 cursor-pointer group shadow-[0_4px_15px_rgba(255,253,245,0.15)]"
                        >
                          <span>{step.buttonText || "Fortalecido — Prosseguir!"}</span>
                          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform text-[#2C1A00]" />
                        </button>
                      </div>
                    </motion.div>
                  );
                }

                // 5. ENGAGEMENT STEP
                if (step.type === 'engagement') {
                  return (
                    <motion.div
                      key={`step-${step.id}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      className="bg-[#FFF8E7] border-[1.5px] border-[#C9A84C] p-6 sm:p-10 rounded-[18px] shadow-[0_4px_24px_rgba(201,168,76,0.15)] text-center space-y-6"
                    >
                      {/* Big central icon with background */}
                      <div className="relative flex items-center justify-center w-24 h-24 mx-auto mb-2">
                        <div className="absolute inset-0 bg-[#C9A84C]/20 rounded-full blur-lg animate-pulse" />
                        <div className="relative flex items-center justify-center w-20 h-20 bg-[#F5D78E] border-[2.5px] border-[#C9A84C] rounded-full shadow-md text-[#C9A84C]">
                          <Sparkles size={40} className="stroke-[2.5]" />
                        </div>
                      </div>

                      {/* Step Title & Decor line below */}
                      <div className="space-y-3">
                        <h2 className="font-serif text-3xl sm:text-4xl text-[#2C1A00] tracking-tight leading-tight font-extrabold">
                          {step.title}
                        </h2>
                        <div className="w-[60px] h-[3px] bg-[#C9A84C] mx-auto rounded-full" />
                        
                        {step.subtitle && (
                          <p className="text-[#6B4C1E] text-sm sm:text-base italic font-bold">
                            {step.subtitle}
                          </p>
                        )}
                      </div>

                      {/* Accent text ribbon - full width of the card context */}
                      {step.accentText && (
                        <div className="bg-[#C9A84C] text-[#2C1A00] font-mono text-xs font-black tracking-widest py-3 px-4 rounded-xl text-center uppercase shadow-sm">
                          ✦ {step.accentText} ✦
                        </div>
                      )}

                      {/* Content with bullets: every line starts with ✦ */}
                      {step.content && (
                        <div className="max-w-xl mx-auto text-left bg-[#FFFFFF] border border-[#E8D5A3] p-5 rounded-xl space-y-3 shadow-inner">
                          {step.content.split('\n\n').map((paragraph, pIdx) => (
                            <p key={pIdx} className="text-[#6B4C1E] text-xs sm:text-sm font-semibold leading-relaxed flex items-start gap-2.5">
                              <span className="text-[#C9A84C] text-sm shrink-0">✦</span>
                              <span>{paragraph}</span>
                            </p>
                          ))}
                        </div>
                      )}

                      {/* Action button */}
                      <div className="pt-4 max-w-md mx-auto">
                        <button
                          id={`btn-next-${step.id}`}
                          onClick={handleNextStep}
                          className="w-full py-4.5 bg-gradient-to-r from-[#C9A84C] to-[#F5A623] hover:from-[#F5A623] hover:to-[#C9A84C] text-[#FFFFFF] font-bold text-base sm:text-lg rounded-[14px] shadow-[0_6px_20px_rgba(201,168,76,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer group shimmer-active"
                        >
                          <span>{step.buttonText || "Avançar"}</span>
                          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform text-[#FFFFFF]" />
                        </button>
                      </div>
                    </motion.div>
                  );
                }

                // 6. DEFAULT PREVIEW / OTHER FALLBACKS
                return (
                  <motion.div
                    key={`step-${step.id}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-[#FFFFFF] border-[1.5px] border-[#C9A84C] p-6 sm:p-10 rounded-[18px] shadow-[0_4px_24px_rgba(201,168,76,0.15)] text-center space-y-6"
                  >
                    {/* Illustration Icon */}
                    {step.illustrationType && renderIllustration(step.illustrationType)}

                    {/* Step Title & Subtitle */}
                    <div className="space-y-2">
                      {step.accentText && (
                        <div className="font-mono text-xs text-[#C9A84C] tracking-widest uppercase mb-1 font-black">
                          {step.accentText}
                        </div>
                      )}
                      <h2 className="font-serif text-3xl sm:text-4xl text-[#2C1A00] tracking-tight leading-tight font-extrabold">
                        {step.title}
                      </h2>
                      {step.subtitle && (
                        <p className="text-[#6B4C1E] text-sm sm:text-base italic font-bold">
                          {step.subtitle}
                        </p>
                      )}
                    </div>

                    {/* Content text */}
                    {step.content && (
                      <div className="p-5 bg-[#FFF8E7] border border-[#E8D5A3] rounded-2xl max-w-xl mx-auto shadow-inner">
                        <p className="text-[#6B4C1E] leading-relaxed text-sm sm:text-base font-semibold whitespace-pre-line text-center">
                          {step.content}
                        </p>
                      </div>
                    )}

                    {/* Action button */}
                    <div className="pt-4 max-w-md mx-auto">
                      <button
                        id={`btn-next-${step.id}`}
                        onClick={handleNextStep}
                        className="w-full py-4.5 bg-gradient-to-r from-[#C9A84C] to-[#F5A623] hover:from-[#F5A623] hover:to-[#C9A84C] text-[#FFFFFF] font-bold text-base sm:text-lg rounded-[14px] shadow-[0_6px_20px_rgba(201,168,76,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer group shimmer-active"
                      >
                        <span>{step.buttonText || "Avançar"}</span>
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform text-[#FFFFFF]" />
                      </button>
                    </div>
                  </motion.div>
                );
              })()}
            </motion.div>
          )}

          {/* STATE 3: LOADING ANIMATED STATE */}
          {appState === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-md mx-auto w-full text-center space-y-8 py-12 px-4"
            >
              {/* Spinner & Flame element */}
              <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                {/* Rotating golden outline */}
                <div className="absolute inset-0 border-4 border-[#F5D78E] border-t-[#C9A84C] rounded-full animate-spin" />
                {/* Inside circle */}
                <div className="w-16 h-16 bg-[#FFF8E7] rounded-full flex items-center justify-center shadow-md border-2 border-[#C9A84C]">
                  <Flame size={32} className="text-[#C9A84C] animate-pulse" />
                </div>
              </div>

              {/* Progress and Texts */}
              <div className="space-y-4">
                <p className="font-serif text-2xl text-[#2C1A00] tracking-tight font-extrabold">
                  Construindo seu Diagnóstico...
                </p>
                <div className="h-6 flex items-center justify-center">
                  <p className="text-[#6B4C1E] italic font-semibold text-sm">
                    {loadingText}
                  </p>
                </div>
              </div>

              {/* Percentage bar */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono font-black text-[#C9A84C]">
                  <span>REUNINDO RESPOSTAS</span>
                  <span className="text-sm font-black">{Math.floor(loadingProgress)}%</span>
                </div>
                <div className="w-full bg-[#F5D78E] h-3.5 rounded-full border border-[#C9A84C]/30 overflow-hidden shadow-inner relative">
                  <div 
                    className="bg-gradient-to-r from-[#C9A84C] to-[#F5A623] h-full transition-all duration-75"
                    style={{ width: `${loadingProgress}%` }}
                  />
                  {/* Subtle shimmer bar inside */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFFDF5]/40 to-transparent animate-btn-shimmer" style={{ backgroundSize: '200% 100%' }} />
                </div>
              </div>
            </motion.div>
          )}

          {/* STATE 4: LEAD FORM CAPTURE */}
          {appState === 'lead_form' && (
            <motion.div
              key="lead_form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-lg mx-auto w-full bg-[#FFFFFF] border-[1.5px] border-[#C9A84C] p-6 sm:p-10 rounded-[20px] shadow-[0_15px_45px_rgba(201,168,76,0.25)] relative text-[#2C1A00]"
            >
              {/* Header inside Form Card */}
              <div className="text-center space-y-3 mb-8">
                <div className="w-14 h-14 bg-[#F5D78E] border-2 border-[#C9A84C] rounded-full mx-auto flex items-center justify-center shadow-md mb-2 text-[#C9A84C]">
                  <Award size={28} className="stroke-[2.5]" />
                </div>
                <h2 className="font-serif text-3xl text-[#2C1A00] tracking-tight font-extrabold">
                  Seu Diagnóstico está pronto!
                </h2>
                <p className="text-[#6B4C1E] text-sm sm:text-base leading-relaxed font-semibold">
                  Preencha seus dados abaixo para salvar seu histórico e revelar o seu resultado completo e personalizado para os 21 dias.
                </p>
              </div>

              <form onSubmit={handleLeadSubmit} className="space-y-5">
                {/* Nome completo */}
                <div>
                  <label className="block text-xs font-mono text-[#6B4C1E] tracking-wider uppercase mb-1.5 font-bold">
                    Nome Completo
                  </label>
                  <div className="relative">
                    <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C9A84C]" />
                    <input
                      id="input-lead-name"
                      type="text"
                      placeholder="Ex: Pedro Henrique Silva"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      className={`w-full bg-[#FFF8E7] border-[1.5px] py-3.5 pl-12 pr-4 rounded-xl text-[#2C1A00] placeholder-[#A07840] focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 transition-all ${
                        formErrors.nome ? 'border-red-500 ring-2 ring-red-500/20' : 'border-[#E8D5A3]'
                      }`}
                    />
                  </div>
                  {formErrors.nome && (
                    <p className="text-red-600 text-xs mt-1.5 flex items-center gap-1 font-bold">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-600" />
                      {formErrors.nome}
                    </p>
                  )}
                </div>

                {/* E-mail */}
                <div>
                  <label className="block text-xs font-mono text-[#6B4C1E] tracking-wider uppercase mb-1.5 font-bold">
                    Seu Melhor E-mail
                  </label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C9A84C]" />
                    <input
                      id="input-lead-email"
                      type="email"
                      placeholder="exemplo@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full bg-[#FFF8E7] border-[1.5px] py-3.5 pl-12 pr-4 rounded-xl text-[#2C1A00] placeholder-[#A07840] focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 transition-all ${
                        formErrors.email ? 'border-red-500 ring-2 ring-red-500/20' : 'border-[#E8D5A3]'
                      }`}
                    />
                  </div>
                  {formErrors.email && (
                    <p className="text-red-600 text-xs mt-1.5 flex items-center gap-1 font-bold">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-600" />
                      {formErrors.email}
                    </p>
                  )}
                </div>

                {/* WhatsApp */}
                <div>
                  <label className="block text-xs font-mono text-[#6B4C1E] tracking-wider uppercase mb-1.5 font-bold">
                    WhatsApp com DDD
                  </label>
                  <div className="relative">
                    <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C9A84C]" />
                    <input
                      id="input-lead-phone"
                      type="text"
                      placeholder="(99) 99999-9999"
                      value={whatsapp}
                      onChange={handleWhatsappChange}
                      maxLength={15}
                      className={`w-full bg-[#FFF8E7] border-[1.5px] py-3.5 pl-12 pr-4 rounded-xl text-[#2C1A00] placeholder-[#A07840] focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 transition-all ${
                        formErrors.whatsapp ? 'border-red-500 ring-2 ring-red-500/20' : 'border-[#E8D5A3]'
                      }`}
                    />
                  </div>
                  {formErrors.whatsapp && (
                    <p className="text-red-600 text-xs mt-1.5 flex items-center gap-1 font-bold">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-600" />
                      {formErrors.whatsapp}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <div className="pt-4">
                  <button
                    id="btn-reveal-result"
                    type="submit"
                    className="w-full py-4.5 bg-gradient-to-r from-[#C9A84C] to-[#F5A623] hover:from-[#F5A623] hover:to-[#C9A84C] text-[#FFFFFF] font-black text-base sm:text-lg rounded-[14px] shadow-[0_6px_20px_rgba(201,168,76,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer group shimmer-active"
                  >
                    <span>Revelar Meu Nível Espiritual</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform text-[#FFFFFF]" />
                  </button>
                </div>
              </form>

              {/* Safety Footer */}
              <div className="mt-6 pt-4 border-t border-[#E8D5A3] text-center flex items-center justify-center gap-2 text-[11px] text-[#A07840] leading-normal font-bold">
                <Lock size={12} className="text-[#C9A84C] shrink-0 stroke-[3]" />
                <span>🔒 Seus dados estão seguros. Não enviamos spam. Você receberá seu diagnóstico e o guia gratuito de preparação.</span>
              </div>
            </motion.div>
          )}

          {/* STATE 5: DIAGNOSTIC RESULT SCREEN + SPECIAL OFFER */}
          {appState === 'result' && resultProfile && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12 max-w-4xl mx-auto w-full"
            >
              
              {/* CARD 1: MAIN DIAGNOSIS */}
              <div className="bg-[#FFFFFF] border-2 border-[#C9A84C] p-6 sm:p-10 rounded-[24px] shadow-[0_12px_40px_rgba(201,168,76,0.18)] relative overflow-hidden space-y-6 text-[#2C1A00]">
                
                {/* Visual success background overlay */}
                <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.08] pointer-events-none hidden md:block">
                  <img src={quizSuccessImg} alt="Watermark" className="w-full h-full object-cover" />
                </div>

                <div className="space-y-4">
                  {/* Results Badge */}
                  <span className="inline-block px-4 py-1.5 bg-[#FFF0C8] border border-[#C9A84C] text-[#2C1A00] rounded-lg font-mono text-xs tracking-wider uppercase font-extrabold shadow-sm">
                    {resultProfile.badge}
                  </span>

                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2C1A00] tracking-tight leading-tight font-extrabold">
                    {resultProfile.title}
                  </h2>

                  <div className="flex items-center gap-2 text-xs font-mono text-[#6B4C1E] font-bold">
                    <span>Pontuação Geral Mapeada:</span>
                    <span className="text-[#2C1A00] font-black bg-[#FFF0C8] px-2.5 py-1 rounded border border-[#C9A84C]/50 shadow-sm">{finalScore} / 110 pontos</span>
                  </div>
                </div>

                {/* Description content */}
                <div className="p-5 bg-[#FFF8E7] border border-[#E8D5A3] rounded-xl leading-relaxed text-[#6B4C1E] text-sm sm:text-base font-semibold">
                  <p>{resultProfile.description}</p>
                </div>

                {/* PILAR BREAKDOWN: 4 progress bars */}
                <div className="space-y-4 pt-4 border-t border-[#E8D5A3]">
                  <h3 className="font-serif text-xl text-[#2C1A00] font-bold">Análise dos Quatro Pilares</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Pilar 1: Motivacao */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono font-bold text-[#6B4C1E]">
                        <span>Intenção e Motivação</span>
                        <span className="text-[#C9A84C] font-black">{pilarScores.motivacao} / 20 pts</span>
                      </div>
                      <div className="h-3 bg-[#FFF8E7] rounded-full overflow-hidden border border-[#C9A84C]/30 shadow-inner">
                        <div className="h-full bg-gradient-to-r from-[#C9A84C] to-[#F5A623]" style={{ width: `${(pilarScores.motivacao / 20) * 100}%` }} />
                      </div>
                    </div>

                    {/* Pilar 2: Disciplina */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono font-bold text-[#6B4C1E]">
                        <span>Disciplina e Preparação</span>
                        <span className="text-[#C9A84C] font-black">{pilarScores.disciplina} / 40 pts</span>
                      </div>
                      <div className="h-3 bg-[#FFF8E7] rounded-full overflow-hidden border border-[#C9A84C]/30 shadow-inner">
                        <div className="h-full bg-gradient-to-r from-[#C9A84C] to-[#F5A623]" style={{ width: `${(pilarScores.disciplina / 40) * 100}%` }} />
                      </div>
                    </div>

                    {/* Pilar 3: Comunhao */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono font-bold text-[#6B4C1E]">
                        <span>Comunhão e Apoio</span>
                        <span className="text-[#C9A84C] font-black">{pilarScores.comunhao} / 20 pts</span>
                      </div>
                      <div className="h-3 bg-[#FFF8E7] rounded-full overflow-hidden border border-[#C9A84C]/30 shadow-inner">
                        <div className="h-full bg-gradient-to-r from-[#C9A84C] to-[#F5A623]" style={{ width: `${(pilarScores.comunhao / 20) * 100}%` }} />
                      </div>
                    </div>

                    {/* Pilar 4: Expectativa de Fe */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono font-bold text-[#6B4C1E]">
                        <span>Fé e Expectativa</span>
                        <span className="text-[#C9A84C] font-black">{pilarScores.expectativa} / 30 pts</span>
                      </div>
                      <div className="h-3 bg-[#FFF8E7] rounded-full overflow-hidden border border-[#C9A84C]/30 shadow-inner">
                        <div className="h-full bg-gradient-to-r from-[#C9A84C] to-[#F5A623]" style={{ width: `${(pilarScores.expectativa / 30) * 100}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* ADVICE & ACTION PLAN */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#E8D5A3]">
                  {/* Advices */}
                  <div className="space-y-4">
                    <h4 className="font-serif text-lg text-[#2C1A00] flex items-center gap-2 font-bold">
                      <Star size={16} className="text-[#C9A84C] fill-[#C9A84C]/20" />
                      Recomendações Espirituais
                    </h4>
                    <ul className="space-y-3">
                      {resultProfile.advice.map((adv, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#6B4C1E] font-semibold leading-relaxed">
                          <span className="text-[#C9A84C] shrink-0 mt-0.5 font-bold">✦</span>
                          <span>{adv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Plan */}
                  <div className="space-y-4">
                    <h4 className="font-serif text-lg text-[#2C1A00] flex items-center gap-2 font-bold">
                      <TrendingUp size={16} className="text-[#C9A84C]" />
                      Seu Plano de Ação Prático
                    </h4>
                    <ol className="space-y-3">
                      {resultProfile.actionPlan.map((act, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#6B4C1E] font-semibold leading-relaxed">
                          <span className="w-5 h-5 bg-[#F5D78E] text-[#2C1A00] rounded-full flex items-center justify-center font-mono text-[10px] font-black shrink-0 mt-0.5 border border-[#C9A84C]/30 shadow-md">
                            {idx + 1}
                          </span>
                          <span>{act}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

              </div>

              {/* CARD 2: SPECIAL PROMOTIONAL OFFER */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="bg-[#FFFDF5] border-2 border-[#C9A84C] p-6 sm:p-10 rounded-[24px] shadow-[0_15px_45px_rgba(201,168,76,0.25)] relative overflow-hidden space-y-8 animate-card-shimmer animate-border-glow text-[#2C1A00]"
              >
                {/* Floating elegant background gold/amber accents */}
                <div className="absolute top-0 right-0 w-52 h-52 rounded-full bg-[#C9A84C]/5 blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-44 h-44 rounded-full bg-[#F5A623]/5 blur-3xl pointer-events-none" />

                {/* Header ribbon */}
                <div className="bg-[#C9A84C] text-[#2C1A00] font-mono text-[10px] sm:text-xs font-black tracking-wider py-2.5 px-4 rounded-xl text-center uppercase shadow-sm border border-[#2C1A00]/10 flex items-center justify-center gap-2 relative z-10">
                  <span>✦ OFERTA VÁLIDA APENAS PARA QUEM COMPLETOU O DIAGNÓSTICO HOJE ✦</span>
                </div>

                {/* Offer Header info */}
                <div className="text-center space-y-3 relative z-10">
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#2C1A00] tracking-tight leading-tight max-w-2xl mx-auto font-bold">
                    {SPECIAL_OFFER.title}
                  </h3>
                  
                  <p className="text-[#5C3E15] text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-medium">
                    {SPECIAL_OFFER.subtitle}
                  </p>
                </div>

                {/* Countdown Timer block - centered & prominent */}
                <div className="flex flex-col items-center justify-center space-y-2.5 py-4 px-6 bg-[#2C1A00]/5 border border-[#C9A84C]/25 rounded-2xl max-w-sm mx-auto text-center relative z-10 shadow-sm">
                  <p className="text-[11px] font-mono font-extrabold uppercase tracking-widest text-[#5C3E15] flex items-center gap-1.5 justify-center">
                    <span>⏳ Oferta expira em:</span>
                  </p>
                  
                  <div className="px-6 py-2 bg-[#1C0F00] text-[#F5A623] font-mono text-3xl sm:text-4xl font-black rounded-xl border border-[#C9A84C]/30 shadow-inner tracking-widest">
                    {formatCountdown(secondsLeft)}
                  </div>
                  
                  <p className="text-[10px] sm:text-[11px] text-[#5C3E15]/80 italic font-bold">
                    Esta oferta não estará disponível ao recarregar a página
                  </p>
                </div>

                {/* Pricing section - centered, large, highly styled */}
                <div className="text-center py-6 border-y border-[#C9A84C]/20 my-2 space-y-2 relative z-10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F5A623]/10 border border-[#F5A623]/30 rounded-full text-[#F5A623] font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider shadow-sm animate-pulse">
                    <span>🔥 Menor preço já praticado</span>
                  </div>

                  <div className="space-y-0.5">
                    <p className="text-[#2C1A00]/50 line-through text-xs sm:text-sm font-semibold tracking-wide">
                      de R$ 97,00
                    </p>
                    
                    <div className="flex items-center justify-center">
                      <span className="font-serif text-6xl sm:text-7xl font-black text-[#C9A84C] tracking-tight drop-shadow-sm">
                        R$ 19,90
                      </span>
                    </div>

                    <p className="text-[#5C3E15] italic text-xs sm:text-sm font-bold tracking-wide">
                      por apenas
                    </p>
                  </div>
                </div>

                {/* Offer Details / Features & Bonus Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  {/* Left: Features list */}
                  <div className="space-y-4">
                    <p className="font-mono text-xs text-[#C9A84C] uppercase tracking-widest font-black border-b border-[#C9A84C]/20 pb-1.5">
                      O QUE VOCÊ VAI RECEBER:
                    </p>
                    <div className="space-y-3">
                      {SPECIAL_OFFER.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#2C1A00] font-medium leading-relaxed">
                          <div className="w-5 h-5 rounded-full bg-[#C9A84C]/15 border border-[#C9A84C]/30 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                            <Check size={12} className="text-[#C9A84C] stroke-[3]" />
                          </div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Bonus card with dashed gold border */}
                  <div className="p-5 sm:p-6 bg-[#FFF8E7] border-2 border-dashed border-[#C9A84C] rounded-2xl flex flex-col justify-between shadow-sm space-y-4">
                    <div className="space-y-2.5">
                      <div className="inline-block px-2.5 py-0.5 bg-[#C9A84C] text-[#FFFDF5] font-mono text-[9px] uppercase tracking-wider font-extrabold rounded">
                        BÔNUS EXCLUSIVO
                      </div>
                      <p className="text-xs sm:text-sm text-[#2C1A00] leading-relaxed font-semibold">
                        {SPECIAL_OFFER.bonus}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#C9A84C]/20 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-red-600 rounded-full animate-ping shrink-0" />
                        <span className="text-[10px] sm:text-xs font-mono font-bold text-[#2C1A00]/70">Status da Turma:</span>
                      </div>
                      <div>
                        <span className="inline-block px-2.5 py-0.5 bg-red-600 border border-red-500 text-white font-mono text-[9px] sm:text-[10px] uppercase tracking-wider font-extrabold rounded shadow-sm animate-blink-slow">
                          {SPECIAL_OFFER.spotsText}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action CTA Button */}
                <div className="pt-4 text-center space-y-3.5 relative z-10">
                  <a
                    id="btn-buy-offer"
                    href="https://go.perfectpay.com.br/PPU38CQD5M5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4.5 sm:py-5 px-6 bg-gradient-to-r from-[#C9A84C] to-[#F5A623] hover:from-[#F5A623] hover:to-[#C9A84C] text-[#2C1A00] font-black text-base sm:text-lg rounded-2xl shadow-[0_8px_25px_rgba(201,168,76,0.5)] transition-all flex items-center justify-center gap-2 cursor-pointer animate-cta-pulse animate-btn-shimmer active:scale-[0.98] decoration-none no-underline"
                    style={{ boxShadow: '0 0 25px rgba(201,168,76,0.6)' }}
                  >
                    <span>🛒 Quero Meus 21 Dias de Transformação →</span>
                  </a>

                  <p className="text-[10px] sm:text-xs text-[#5C3E15]/80 font-bold flex items-center justify-center gap-1.5">
                    <Lock size={13} className="text-[#C9A84C] stroke-[3]" />
                    <span>Garantia incondicional de 7 dias — Compra 100% segura</span>
                  </p>
                </div>

              </motion.div>

              {/* SECTION 3: TESTIMONIALS / PROVA SOCIAL */}
              <div className="space-y-6 pt-4">
                <div className="text-center space-y-2">
                  <span className="font-mono text-[10px] text-[#C9A84C] uppercase tracking-widest font-black">Depoimentos & Relatos</span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#2C1A00] tracking-tight font-extrabold">
                    Quem já experimentou a consagração guiada
                  </h3>
                </div>

                {/* Interactive Auto-playing Image Carousel */}
                <TestimonialCarousel />
              </div>

              {/* SECTION 4: BIBLICAL CLOSING QUOTE */}
              <div className="border-t border-[#E8D5A3] pt-10 text-center max-w-2xl mx-auto space-y-4">
                <div className="w-10 h-10 bg-[#FFF8E7] border border-[#C9A84C]/35 rounded-full flex items-center justify-center mx-auto text-[#C9A84C] mb-2 shadow-sm">
                  <Quote size={16} />
                </div>
                <blockquote className="font-serif italic text-lg text-[#2C1A00] leading-relaxed font-bold">
                  {REFLECTION_QUOTE.text}
                </blockquote>
                <div>
                  <cite className="font-mono text-xs text-[#C9A84C] font-black tracking-wider block">
                    {REFLECTION_QUOTE.source}
                  </cite>
                  <span className="text-[10px] text-[#6B4C1E] uppercase tracking-widest block mt-1.5 max-w-md mx-auto leading-relaxed font-bold">
                    {REFLECTION_QUOTE.context}
                  </span>
                </div>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#C9A84C]/25 bg-[#1A0F00] py-8 text-center text-xs text-[#F5D78E] tracking-wide mt-auto relative z-10 shadow-inner">
        <div className="max-w-6xl mx-auto px-4 space-y-3">
          <p className="font-bold text-[#FFF8E7]">© {new Date().getFullYear()} Jejum de Daniel 21 Dias. Todos os direitos reservados.</p>
          <p className="max-w-2xl mx-auto leading-relaxed text-[10px] text-[#F5D78E]/70 font-semibold">
            Este quiz de diagnóstico espiritual é um instrumento para reflexão e autoavaliação pessoal de fé e rotina religiosa. As sugestões de cardápio são de caráter puramente devocional tradicional baseadas nas escrituras bíblicas do Livro de Daniel.
          </p>
        </div>
      </footer>

      {/* DETAILED CHECKOUT SUCCESS POPUP MODAL (Celebrate decision) */}
      <AnimatePresence>
        {showCheckoutModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#FFFFFF] border-2 border-[#C9A84C] max-w-md w-full rounded-2xl p-6 shadow-[0_15px_45px_rgba(201,168,76,0.35)] relative space-y-4 text-center text-[#2C1A00]"
            >
              <button
                onClick={() => setShowCheckoutModal(false)}
                className="absolute top-4 right-4 text-[#6B4C1E] hover:text-[#2C1A00] transition-colors"
              >
                <X size={20} />
              </button>

              <div className="w-16 h-16 bg-[#FFF8E7] rounded-full flex items-center justify-center mx-auto border-2 border-[#C9A84C] shadow-sm text-[#C9A84C]">
                <Flame size={28} className="stroke-[2.5]" />
              </div>

              <div className="space-y-2">
                <h4 className="font-serif text-2xl text-[#2C1A00] font-extrabold">Sua jornada começou!</h4>
                <p className="text-sm text-[#C9A84C] font-mono uppercase tracking-wider font-black">Inscrição simulada com sucesso</p>
                <p className="text-xs text-[#6B4C1E] leading-relaxed font-semibold">
                  Parabéns pela sua decisão e coragem! No ambiente real, você seria redirecionado(a) para um gateway de pagamento seguro para concluir a inscrição de <strong>R$ 19,90</strong>.
                </p>
              </div>

              <div className="p-4 bg-[#FFFDF5] border border-[#E8D5A3] rounded-xl space-y-2 text-left">
                <p className="font-serif text-sm text-[#2C1A00] mb-2 flex items-center gap-1.5 font-bold">
                  <Award size={14} className="text-[#C9A84C]" />
                  Próximos Passos Imediatos:
                </p>
                <div className="space-y-1.5 text-xs text-[#6B4C1E] font-bold">
                  <div className="flex items-center gap-2">
                    <Check size={12} className="text-[#C9A84C] stroke-[3]" />
                    <span>Acesso ao Cardápio enviado no seu E-mail</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={12} className="text-[#C9A84C] stroke-[3]" />
                    <span>Link do WhatsApp do Grupo enviado no seu celular</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={12} className="text-[#C9A84C] stroke-[3]" />
                    <span>Download instantâneo do Diário Espiritual (Bônus)</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowCheckoutModal(false)}
                className="w-full py-3.5 bg-gradient-to-r from-[#C9A84C] to-[#F5A623] hover:from-[#F5A623] hover:to-[#C9A84C] text-[#FFFFFF] font-black rounded-xl transition-all cursor-pointer shadow-md"
              >
                Prosseguir
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
