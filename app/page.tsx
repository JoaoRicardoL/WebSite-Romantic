"use client";

import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Star, Clock, Gift, X } from "lucide-react";

export default function RomanticProposalSite() {
  const [opened, setOpened] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [showSecret, setShowSecret] = useState<string | null>(null);
  const [saidYes, setSaidYes] = useState(false);
  const [celebrationStage, setCelebrationStage] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noClicks, setNoClicks] = useState(0);
  const [noText, setNoText] = useState("Não 😳");
  const [currentPage, setCurrentPage] = useState(0);

  const [timeTogether, setTimeTogether] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const letterPages = [
    `Ana Clara...\n\nDesde que você entrou na minha vida, tudo mudou.\n\nSeu sorriso sempre me alegra.\nSeu jeitinho me desmonta.\nSeu olhar me ilumina.\nTudo em você virou meu lugar favorito.`,
    `Cada momento com você virou memória favorita.\n\nSua voz me acalma.\nSeu cuidado me faz sentir em casa.\nSeu jeitinho me faz sorrir até sem motivo.`,
    `E depois de tudo isso...\n\neu percebi uma coisa:\n\nmeu coração já escolheu você faz tempo 💖`,
  ];

  const currentLetter = letterPages[currentPage];

  const secrets = [
    "Você encontrou um segredo 💌",
    "Eu sabia que você clicaria aqui hihi ✨",
    "Meu coração já escolheu você 💘",
    "Você é mais especial do que imagina 🌷",
  ];

  useEffect(() => {
    setMounted(true);
    const updateViewport = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useEffect(() => {
    const move = (e: MouseEvent) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    const startDate = new Date("2026-03-09T22:48:00");

    const updateCounter = () => {
      const now = new Date();
      let years = now.getFullYear() - startDate.getFullYear();
      let months = now.getMonth() - startDate.getMonth();
      let days = now.getDate() - startDate.getDate();

      if (days < 0) {
        months--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        days += prevMonth;
      }

      if (months < 0) {
        years--;
        months += 12;
      }

      const diff = now.getTime() - startDate.getTime();
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeTogether({ years, months, days, hours, minutes, seconds });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!opened) return;
    let i = 0;
    setTypedText("");

    const interval = setInterval(() => {
      i++;
      setTypedText(currentLetter.slice(0, i));
      if (i >= currentLetter.length) clearInterval(interval);
    }, 28);

    return () => clearInterval(interval);
  }, [opened, currentPage, currentLetter]);

  useEffect(() => {
    if (opened && audioRef.current) {
      const audio = audioRef.current;
      audio.volume = 0;
      audio.play().catch(() => {});

      let vol = 0;
      const fade = setInterval(() => {
        vol += 0.05;
        if (audioRef.current) audioRef.current.volume = Math.min(vol, 1);
        if (vol >= 1) clearInterval(fade);
      }, 200);

      return () => clearInterval(fade);
    }
  }, [opened]);

  useEffect(() => {
    if (saidYes) {
      setCelebrationStage(1);
      const timer = setTimeout(() => setCelebrationStage(2), 2600);
      return () => clearTimeout(timer);
    }
  }, [saidYes]);

  const petals = useMemo(() => Array.from({ length: 15 }, (_, i) => ({ id: i, x: Math.random() * 100, duration: 8 + i, delay: Math.random() * 2 })), []);
  const stars = useMemo(() => Array.from({ length: 40 }, (_, i) => ({ id: i, x: Math.random() * 100, y: Math.random() * 100 })), []);
  const hearts = useMemo(() => Array.from({ length: 50 }, (_, i) => ({ id: i, x: Math.random() * 100, delay: Math.random() * 2 })), []);

  const memories = [
    { title: "Muito lindinha 💕", text: "Você arrumada é algo espetacular", image: "/fotos/coisaLinda.jpg", note: "fofinha demais 💖", rotate: "-rotate-2" },
    { title: "Seu cabelo... 🌷", text: "Esse cabelo ficou lindo em você", image: "/fotos/lisin.jpg", note: "minha lindinha ✨", rotate: "rotate-2" },
    { title: "Minha favorita 💌", text: "Essa eu nunca enjoo de olhar", image: "/fotos/fotoFavorita.jpg", note: "inesquecível 💖", rotate: "-rotate-1" },
  ];

  const getStarDistance = (x: number, y: number) => {
    if (!viewport.width || !viewport.height) return 999;
    const dx = (cursor.x / viewport.width) * 100 - x;
    const dy = (cursor.y / viewport.height) * 100 - y;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const handleNoClick = () => {
    if (noClicks === 0) return void (setNoText("Tem certeza? 🥺"), setNoClicks(1));
    if (noClicks === 1) return void (setNoText("Pensa direitinho 😭"), setNoClicks(2));

    const maxX = Math.min(viewport.width / 3, 180);
    const maxY = Math.min(viewport.height / 4, 120);
    const x = Math.random() * maxX * 2 - maxX;
    const y = Math.random() * maxY * 2 - maxY;
    setNoPos({ x, y });
    setNoText("Não 😭");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-950 via-pink-900 to-black text-white overflow-hidden relative">
      <audio ref={audioRef} loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      <div className="absolute inset-0 opacity-30 blur-3xl pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-rose-400 rounded-full" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-pink-500 rounded-full" />
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {petals.map((petal) => (
          <motion.div
            key={petal.id}
            className="absolute text-pink-300"
            initial={{ y: '-10vh', x: `${petal.x}%`, opacity: 0.4 }}
            animate={{ y: '110vh', rotate: 360, opacity: [0.4, 0.8, 0.2] }}
            transition={{ duration: petal.duration, delay: petal.delay, repeat: Infinity, ease: 'linear' }}
          >🌸</motion.div>
        ))}
      </div>

      {mounted && stars.map((star) => {
        const dist = getStarDistance(star.x, star.y);
        return (
          <motion.div
            key={star.id}
            onClick={() => setShowSecret(secrets[Math.floor(Math.random() * secrets.length)])}
            className="absolute cursor-pointer z-10"
            style={{ left: `${star.x}%`, top: `${star.y}%` }}
            animate={{ scale: dist < 15 ? 2 : 1, opacity: dist < 15 ? 1 : 0.5 }}
          >
            <Star size={10} className="text-white" />
          </motion.div>
        );
      })}

      <section className="relative z-20 flex flex-col items-center justify-center min-h-screen text-center px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }} className="max-w-4xl">
          <p className="text-pink-200 tracking-[0.3em] uppercase text-sm mb-4">Para alguém que mudou minha vida ✨</p>
          <h1 className="text-5xl md:text-7xl font-serif leading-tight text-pink-200">Para Ana Clara Carvalho Ogrim 💖</h1>
          <p className="mt-8 text-lg md:text-xl text-pink-100/80">Algumas pessoas aparecem na nossa vida...<br />e viram nosso porto seguro.</p>
          <motion.button whileHover={{ scale: 1.05 }} onClick={() => setOpened(true)} className="mt-10 px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center gap-2 mx-auto">
            <Sparkles size={18} /> Abrir carta
          </motion.button>
        </motion.div>
      </section>

      <section className="relative z-20 px-6 py-16">
        <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 text-center">
          <div className="flex justify-center mb-4"><Clock /></div>
          <h2 className="text-3xl font-serif mb-4">Desde aquela noite ✨</h2>
          <p className="text-xl text-pink-100">
            {timeTogether.years} anos • {timeTogether.months} meses • {timeTogether.days} dias<br />
            {timeTogether.hours}h • {timeTogether.minutes}m • {timeTogether.seconds}s
          </p>
        </div>
      </section>

      <section className="relative z-20 px-6 py-16">
        <h2 className="text-4xl text-center font-serif mb-10">Algumas fotos favoritas hihi ✨</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {memories.map((memory, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className={`bg-white text-black p-4 rounded-sm shadow-2xl ${memory.rotate}`}>
              <div className="relative h-64 w-full mb-4">
                <Image src={memory.image} alt={memory.title} fill className="object-cover" />
              </div>
              <p className="text-center text-sm text-pink-500 italic mb-2">{memory.note}</p>
              <h3 className="font-bold text-lg">{memory.title}</h3>
              <p>{memory.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {opened && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-6">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-2xl bg-white text-black rounded-3xl p-8 relative whitespace-pre-line">
              <button onClick={() => setOpened(false)} className="absolute top-4 right-4"><X /></button>
              <h2 className="text-3xl font-serif text-pink-600 mb-6">Uma carta pra você 💌</h2>
              <p className="leading-8 text-lg min-h-[250px]">{typedText}</p>
              <div className="flex justify-between mt-6">
                <button disabled={currentPage === 0} onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}>← Voltar</button>
                <button disabled={currentPage === letterPages.length - 1} onClick={() => setCurrentPage((p) => Math.min(letterPages.length - 1, p + 1))}>Próxima →</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSecret && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowSecret(null)} className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-pink-500 px-6 py-3 rounded-2xl z-50">
            {showSecret}
          </motion.div>
        )}
      </AnimatePresence>

      <section className="relative z-20 px-6 py-24 text-center">
        <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-2xl rounded-3xl p-10 border border-white/20">
          <div className="flex justify-center mb-4"><Gift /></div>
          <p className="text-pink-200 mb-4">Meu amor... </p>
          <h2 className="text-5xl font-serif mb-8">Você aceita namorar comigo? 💘</h2>
          {!saidYes && (
            <div className="flex justify-center gap-4 flex-wrap relative">
              <button onClick={() => setSaidYes(true)} className="px-8 py-4 rounded-2xl bg-rose-500">Sim 💖</button>
              <motion.button onClick={handleNoClick} animate={{ x: noPos.x, y: noPos.y }} className="px-8 py-4 rounded-2xl bg-white/10">{noText}</motion.button>
            </div>
          )}
        </div>
      </section>

      {saidYes && (
        <div className="fixed inset-0 z-50 pointer-events-none bg-black/40">
          {hearts.map((heart) => (
            <motion.div key={heart.id} initial={{ y: '100%', x: `${heart.x}%`, opacity: 1 }} animate={{ y: '-10%', opacity: 0 }} transition={{ duration: 3, delay: heart.delay }} className="absolute text-pink-400">
              <Heart fill="currentColor" />
            </motion.div>
          ))}
          <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute inset-0 flex items-center justify-center text-center px-6 text-4xl md:text-6xl font-bold text-pink-300">
            {celebrationStage === 1 ? 'Agora não tem mais volta hihi' : 'TAMO NAMORANDOOOOO 💥💘✨'}
          </motion.div>
        </div>
      )}
    </div>
  );
}
