import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  Image as ImageIcon,
  Info,
  MessageSquare,
  Mic,
  MicOff,
  PhoneOff,
  Send,
  ShieldCheck,
  UserCheck,
  Video,
  VideoOff,
  Volume2,
} from 'lucide-react';
import { CLINIC_IMAGES, DOCTORS } from '../data/clinicData';
import { PageRoute } from '../types/clinic';
import { ResilientImage } from './ResilientImage';

interface TelehealthSectionProps {
  onBookTelehealth: (doctorId?: string) => void;
  onNavigate: (page: PageRoute) => void;
}

type SimulationStage = 'lobby' | 'waiting' | 'in-call' | 'ended';

interface ChatMessage {
  id: string;
  sender: 'doctor' | 'patient';
  text: string;
  time: string;
}

const CONSULTATION_TOPICS = [
  {
    id: 'sensitivity',
    label: 'Tooth Sensitivity or Pain Triage',
    duration: '15–20 min',
    guidance: 'Have a small flashlight handy in case your dentist asks to check a specific area.',
    careNote: 'Avoid very cold or sweet foods on the sensitive side until your dentist evaluates it.',
  },
  {
    id: 'aligners',
    label: 'Braces & Clear Aligner Check-In',
    duration: '15 min',
    guidance: 'Keep your current aligner tray and next numbered set nearby during the video visit.',
    careNote: 'Wear aligners 20–22 hours daily and rinse trays with cool water after meals.',
  },
  {
    id: 'post-care',
    label: 'Post-Treatment Recovery Follow-Up',
    duration: '15 min',
    guidance: 'Note any swelling, tenderness, or medication questions before entering the room.',
    careNote: 'Continue gentle warm salt-water rinses if recommended after your recent visit.',
  },
  {
    id: 'whitening',
    label: 'Cosmetic & Whitening Assessment',
    duration: '20 min',
    guidance: 'Sit facing natural daylight or a soft front light so tooth shade appears accurately.',
    careNote: 'A baseline cleaning is recommended prior to clinical whitening for even brightness.',
  },
];

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getCurrentTimeLabel(): string {
  return new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

function generateSimulatedReply(input: string, doctorName: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('pain') || lower.includes('ache') || lower.includes('hurt')) {
    return `${doctorName}: Thank you for sharing that detail. Rinse gently with warm water and avoid chewing hard foods on that side—let us review whether an in-clinic X-ray is needed next.`;
  }
  if (lower.includes('aligner') || lower.includes('brace') || lower.includes('tray')) {
    return `${doctorName}: That tracking update is helpful. Keep wearing your current set as scheduled, and we can confirm your next tray switch right here on video.`;
  }
  if (lower.includes('whiten') || lower.includes('stain') || lower.includes('bright')) {
    return `${doctorName}: We can evaluate your enamel shade first and pair desensitizing minerals with brightening so your teeth stay comfortable.`;
  }
  return `${doctorName}: Noted—I have added that to your consultation summary. We will walk through practical home steps and let you know if an in-clinic visit is helpful.`;
}

export const TelehealthSection: React.FC<TelehealthSectionProps> = ({
  onBookTelehealth,
  onNavigate,
}) => {
  const [stage, setStage] = useState<SimulationStage>('lobby');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(DOCTORS[0].id);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(CONSULTATION_TOPICS[0].id);
  const [patientNote, setPatientNote] = useState<string>('');

  // Simulated device states
  const [micEnabled, setMicEnabled] = useState<boolean>(true);
  const [cameraEnabled, setCameraEnabled] = useState<boolean>(true);
  const [speakerTested, setSpeakerTested] = useState<boolean>(false);

  // Waiting room & call timers
  const [waitSeconds, setWaitSeconds] = useState<number>(0);
  const [dentistReady, setDentistReady] = useState<boolean>(false);
  const [callSeconds, setCallSeconds] = useState<number>(0);

  // In-call UI toggles
  const [chatOpen, setChatOpen] = useState<boolean>(true);
  const [showSharedGuide, setShowSharedGuide] = useState<boolean>(false);
  const [chatInput, setChatInput] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const selectedDoctor = useMemo(
    () => DOCTORS.find((d) => d.id === selectedDoctorId) || DOCTORS[0],
    [selectedDoctorId]
  );

  const selectedTopic = useMemo(
    () => CONSULTATION_TOPICS.find((t) => t.id === selectedTopicId) || CONSULTATION_TOPICS[0],
    [selectedTopicId]
  );

  // Waiting room timer & simulated queue progression
  useEffect(() => {
    if (stage !== 'waiting') return;
    setWaitSeconds(0);
    setDentistReady(false);

    const readyTimer = window.setTimeout(() => {
      setDentistReady(true);
    }, 3500);

    const interval = window.setInterval(() => {
      setWaitSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      window.clearTimeout(readyTimer);
      window.clearInterval(interval);
    };
  }, [stage]);

  // Active video call elapsed duration timer
  useEffect(() => {
    if (stage !== 'in-call') return;
    setCallSeconds(0);
    const interval = window.setInterval(() => {
      setCallSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [stage]);

  const handleTestSpeaker = () => {
    setSpeakerTested(true);
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      }
    } catch {
      // Audio playback skipped cleanly if blocked
    }
  };

  const handleEnterCall = () => {
    const initialMessages: ChatMessage[] = [
      {
        id: 'msg-welcome',
        sender: 'doctor',
        text: `Hello! I am ${selectedDoctor.name}. Thank you for joining our virtual room for ${selectedTopic.label}.`,
        time: getCurrentTimeLabel(),
      },
    ];

    if (patientNote.trim()) {
      initialMessages.push({
        id: 'msg-note',
        sender: 'patient',
        text: patientNote.trim(),
        time: getCurrentTimeLabel(),
      });
      initialMessages.push({
        id: 'msg-note-ack',
        sender: 'doctor',
        text: `I received your note before the call. Let us take a look at your questions together.`,
        time: getCurrentTimeLabel(),
      });
    }

    setMessages(initialMessages);
    setShowSharedGuide(false);
    setStage('in-call');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `patient-${Date.now()}`,
      sender: 'patient',
      text: trimmed,
      time: getCurrentTimeLabel(),
    };

    const replyMsg: ChatMessage = {
      id: `doc-${Date.now() + 1}`,
      sender: 'doctor',
      text: generateSimulatedReply(trimmed, selectedDoctor.name),
      time: getCurrentTimeLabel(),
    };

    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setChatInput('');
  };

  return (
    <section className="py-12 lg:py-16 bg-[#F8FAFC] min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#0284C7]">
              <span>Virtual Dental Care</span>
              <span aria-hidden="true">·</span>
              <span>Interactive Waiting Room &amp; Video UI Simulation</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2942] [text-wrap:balance]">
              SmileCare Telehealth Consultation
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Preview our virtual check-in lobby, simulated waiting room queue, and dentist video
              consultation suite from home before scheduling a visit.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onBookTelehealth(selectedDoctor.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5E] transition-colors whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              Book Telehealth Visit
            </button>
          </div>
        </div>

        {/* Simulation Mode Disclaimer */}
        <div className="rounded-xl bg-[#E0F2FE]/55 border border-[#BAE6FD] px-4 py-3.5 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#0F2942] leading-relaxed">
            <strong>Interactive Simulation Notice:</strong> This Telehealth lobby, waiting room,
            and video call interface is a front-end UI demonstration using sample doctor data. No
            live webcam stream or medical data is transmitted.
          </p>
        </div>

        {/* STAGE 1: PRE-CHECK & LOBBY SETUP */}
        {stage === 'lobby' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Consultation Configuration */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-[#0F2942]">
                  1. Configure Your Virtual Check-In
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Select a SmileCare specialist and consultation topic to enter the waiting room.
                </p>
              </div>

              {/* Specialist Picker */}
              <div className="space-y-3">
                <span className="block text-sm font-semibold text-[#0F2942]">
                  Select Specialist (Sample Profiles)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {DOCTORS.map((doc) => {
                    const active = doc.id === selectedDoctorId;
                    return (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => setSelectedDoctorId(doc.id)}
                        className={`text-left rounded-xl border p-3.5 transition-colors flex flex-col gap-2.5 ${
                          active
                            ? 'border-[#0284C7] bg-[#E0F2FE]/35'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                            <ResilientImage
                              src={doc.imageUrl}
                              alt={doc.name}
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="font-display text-sm font-bold text-[#0F2942] truncate">
                              {doc.name}
                            </div>
                            <div className="text-xs text-slate-500 truncate">
                              {doc.qualification}
                            </div>
                          </div>
                        </div>
                        <div className="text-xs text-[#059669] font-medium leading-snug">
                          {doc.specialization}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Topic Picker */}
              <div className="space-y-3">
                <label
                  htmlFor="telehealth-topic"
                  className="block text-sm font-semibold text-[#0F2942]"
                >
                  Consultation Reason
                </label>
                <select
                  id="telehealth-topic"
                  value={selectedTopicId}
                  onChange={(e) => setSelectedTopicId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                >
                  {CONSULTATION_TOPICS.map((topic) => (
                    <option key={topic.id} value={topic.id}>
                      {topic.label} ({topic.duration})
                    </option>
                  ))}
                </select>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong>Preparation tip:</strong> {selectedTopic.guidance}
                </p>
              </div>

              {/* Optional Pre-Visit Symptom Note */}
              <div className="space-y-2">
                <label
                  htmlFor="telehealth-note"
                  className="block text-sm font-semibold text-[#0F2942]"
                >
                  Pre-Visit Symptom or Question Note{' '}
                  <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <textarea
                  id="telehealth-note"
                  rows={3}
                  value={patientNote}
                  onChange={(e) => setPatientNote(e.target.value)}
                  placeholder="Share any tooth sensitivity, aligner fit question, or post-care note for the dentist..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStage('waiting')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5E] transition-colors"
                >
                  Enter Virtual Waiting Room
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onBookTelehealth(selectedDoctor.id)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white text-[#0F2942] text-sm font-semibold hover:bg-slate-50 transition-colors"
                >
                  Schedule Future Time Slot
                </button>
              </div>
            </div>

            {/* Right: Device & Audio Readiness Mockup */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-[#0F2942]">
                    2. Device Readiness Preview
                  </h2>
                  <span className="text-xs font-medium text-[#059669]">Simulated Check</span>
                </div>

                {/* Camera Preview Frame */}
                <div className="aspect-video rounded-xl overflow-hidden bg-[#0F2942] relative border border-slate-200 flex items-center justify-center">
                  {cameraEnabled ? (
                    <div className="w-full h-full bg-gradient-to-br from-[#0F2942] via-[#173A5E] to-[#0E3A4C] flex flex-col items-center justify-center text-white p-6 text-center space-y-2">
                      <div className="w-16 h-16 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-lg font-display font-bold">
                        You
                      </div>
                      <div className="text-sm font-medium">Patient Camera Preview Active</div>
                      <div className="text-xs text-slate-300">
                        Simulated preview · Soft front lighting recommended
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-slate-300 space-y-2 p-6 text-center">
                      <VideoOff className="w-8 h-8 text-slate-400" />
                      <div className="text-sm font-medium text-white">Camera Paused</div>
                      <div className="text-xs text-slate-400">
                        Enable camera below if you want to show your smile during the visit
                      </div>
                    </div>
                  )}
                </div>

                {/* Mic / Camera / Speaker Controls */}
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMicEnabled((prev) => !prev)}
                    className={`flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl border text-xs font-semibold transition-colors ${
                      micEnabled
                        ? 'bg-[#E0F2FE]/50 border-[#7DD3FC] text-[#0F2942]'
                        : 'bg-slate-50 border-slate-200 text-slate-500'
                    }`}
                  >
                    {micEnabled ? <Mic className="w-4 h-4 text-[#0284C7]" /> : <MicOff className="w-4 h-4" />}
                    <span>{micEnabled ? 'Mic Ready' : 'Mic Muted'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCameraEnabled((prev) => !prev)}
                    className={`flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl border text-xs font-semibold transition-colors ${
                      cameraEnabled
                        ? 'bg-[#E0F2FE]/50 border-[#7DD3FC] text-[#0F2942]'
                        : 'bg-slate-50 border-slate-200 text-slate-500'
                    }`}
                  >
                    {cameraEnabled ? (
                      <Video className="w-4 h-4 text-[#0284C7]" />
                    ) : (
                      <VideoOff className="w-4 h-4" />
                    )}
                    <span>{cameraEnabled ? 'Cam Ready' : 'Cam Off'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleTestSpeaker}
                    className={`flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl border text-xs font-semibold transition-colors ${
                      speakerTested
                        ? 'bg-[#D1FAE5]/60 border-[#A7F3D0] text-[#059669]'
                        : 'bg-white border-slate-200 text-[#0F2942] hover:bg-slate-50'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{speakerTested ? 'Tone Played' : 'Test Audio'}</span>
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                <h3 className="font-display text-base font-bold text-[#0F2942] flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#059669]" />
                  When Telehealth Helps Most
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                  <li>• Quick evaluation of sudden tooth sensitivity or mild swelling</li>
                  <li>• Clear aligner progress reviews between in-clinic adjustments</li>
                  <li>• Post-filling or root canal recovery questions from home</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: VIRTUAL WAITING ROOM SIMULATION */}
        {stage === 'waiting' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                    <ResilientImage
                      src={selectedDoctor.imageUrl}
                      alt={selectedDoctor.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#0284C7]">
                      Virtual Waiting Room · {selectedTopic.label}
                    </div>
                    <h2 className="font-display text-2xl font-bold text-[#0F2942]">
                      {dentistReady
                        ? `${selectedDoctor.name} Is Ready for You`
                        : `Checked In for ${selectedDoctor.name}`}
                    </h2>
                  </div>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <div className="text-xs text-slate-500">Wait Time Elapsed</div>
                  <div className="font-mono text-2xl font-bold text-[#0F2942] tabular-nums">
                    {formatDuration(waitSeconds)}
                  </div>
                </div>
              </div>

              {/* Queue Status Banner */}
              <div
                className={`rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                  dentistReady
                    ? 'bg-[#D1FAE5]/55 border-[#A7F3D0]'
                    : 'bg-[#E0F2FE]/50 border-[#BAE6FD]'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0F2942]">
                    {dentistReady ? (
                      <>
                        <UserCheck className="w-5 h-5 text-[#059669]" />
                        <span>Consultation Room Open — Ready to Connect</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-5 h-5 text-[#0284C7]" />
                        <span>Queue Position: #1 (Preparing Your Virtual Room...)</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600">
                    {dentistReady
                      ? 'Your dentist has reviewed your check-in topic and opened the simulated video suite.'
                      : 'Simulating clinic check-in handoff. Your room will open in a moment, or you can join directly below.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleEnterCall}
                  className={`px-5 py-3 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    dentistReady
                      ? 'bg-[#059669] text-white hover:bg-[#047857]'
                      : 'bg-[#0F2942] text-white hover:bg-[#173A5E]'
                  }`}
                >
                  Join Video Call
                </button>
              </div>

              {/* Waiting Room Checklist & Symptom Note */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-xl border border-slate-200 p-5 space-y-3 bg-[#F8FAFC]">
                  <h3 className="font-display text-sm font-bold text-[#0F2942] flex items-center gap-2">
                    <ClipboardList className="w-4 h-4 text-[#0284C7]" />
                    Pre-Call Comfort Checklist
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                      <span>{selectedTopic.guidance}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                      <span>Choose a quiet space so your dentist can hear you clearly.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                      <span>Have your medication list or aligner case within reach.</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 p-5 space-y-2.5">
                  <label
                    htmlFor="waiting-room-note"
                    className="block font-display text-sm font-bold text-[#0F2942]"
                  >
                    Update Note for {selectedDoctor.name}
                  </label>
                  <textarea
                    id="waiting-room-note"
                    rows={3}
                    value={patientNote}
                    onChange={(e) => setPatientNote(e.target.value)}
                    placeholder="Add anything you want your dentist to see when the call opens..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  />
                  <div className="text-xs text-slate-500">
                    This note appears automatically inside the consultation chat panel.
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMicEnabled((prev) => !prev)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                      micEnabled
                        ? 'bg-white border-slate-300 text-[#0F2942]'
                        : 'bg-rose-50 border-rose-200 text-rose-700'
                    }`}
                  >
                    {micEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                    {micEnabled ? 'Mic On' : 'Mic Muted'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCameraEnabled((prev) => !prev)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                      cameraEnabled
                        ? 'bg-white border-slate-300 text-[#0F2942]'
                        : 'bg-rose-50 border-rose-200 text-rose-700'
                    }`}
                  >
                    {cameraEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                    {cameraEnabled ? 'Camera On' : 'Camera Off'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setStage('lobby')}
                  className="text-xs sm:text-sm font-medium text-slate-600 hover:text-[#0F2942] transition-colors"
                >
                  Leave Waiting Room
                </button>
              </div>
            </div>

            {/* Right Sidebar: Doctor Card */}
            <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <div className="text-xs font-medium text-[#0284C7]">Your Consulting Specialist</div>
              <h3 className="font-display text-lg font-bold text-[#0F2942]">
                {selectedDoctor.name}
              </h3>
              <p className="text-xs font-medium text-[#059669]">{selectedDoctor.specialization}</p>
              <p className="text-sm text-slate-600 leading-relaxed">{selectedDoctor.shortBio}</p>
              <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                Typical duration: <span className="font-semibold text-[#0F2942]">{selectedTopic.duration}</span>
              </div>
            </aside>
          </div>
        )}

        {/* STAGE 3: VIDEO CALL UI MOCKUP */}
        {stage === 'in-call' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Main Video Stage */}
            <div
              className={`${
                chatOpen ? 'lg:col-span-8' : 'lg:col-span-12'
              } bg-[#091B2C] rounded-2xl border border-slate-800 overflow-hidden flex flex-col justify-between min-h-[540px]`}
            >
              {/* Top Call Status Strip */}
              <div className="px-5 py-3.5 bg-[#0F2942]/90 border-b border-slate-700/70 flex flex-wrap items-center justify-between gap-3 text-white">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-sm font-semibold truncate">{selectedDoctor.name}</span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span className="text-xs text-slate-300 truncate">{selectedTopic.label}</span>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-xs text-[#7DD3FC] font-medium">
                    Video Call UI Mockup
                  </span>
                  <span className="font-mono text-xs font-semibold bg-white/10 px-2.5 py-1 rounded-md tabular-nums">
                    {formatDuration(callSeconds)}
                  </span>
                </div>
              </div>

              {/* Video Canvas */}
              <div className="relative flex-1 min-h-[360px] bg-[#0B2239] overflow-hidden flex items-center justify-center">
                {showSharedGuide ? (
                  <div className="w-full h-full p-6 sm:p-8 flex flex-col justify-between bg-[#0F2942] text-white">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-semibold text-[#7DD3FC]">
                          Shared Care Visual · Clinical Reference
                        </div>
                        <h3 className="font-display text-xl font-bold mt-1">
                          Preventive Care &amp; Hygiene Reference
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowSharedGuide(false)}
                        className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
                      >
                        Return to Dentist Feed
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center my-4">
                      <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-700">
                        <ResilientImage
                          src={CLINIC_IMAGES.hygieneCare}
                          alt="Dental hygiene reference studio visual"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-3 text-sm text-slate-200">
                        <p className="font-semibold text-white">{selectedTopic.label}</p>
                        <p className="leading-relaxed text-slate-300">{selectedTopic.careNote}</p>
                        <p className="text-xs text-[#A7F3D0]">
                          Tip: Track your morning and evening brushing in the SmileCare Daily
                          Routine Dashboard after this call.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <ResilientImage
                      src={selectedDoctor.imageUrl}
                      alt={`${selectedDoctor.name} simulated telehealth video feed`}
                      className="w-full h-full max-h-[440px] object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#091B2C]/85 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-4 left-4 right-44 text-white space-y-0.5">
                      <div className="font-display text-base sm:text-lg font-bold">
                        {selectedDoctor.name}
                      </div>
                      <div className="text-xs text-slate-200">
                        {selectedDoctor.qualification} · {selectedDoctor.specialization}
                      </div>
                    </div>
                  </>
                )}

                {/* Patient Self-View Picture-in-Picture */}
                <div className="absolute bottom-4 right-4 w-36 sm:w-44 aspect-video rounded-xl overflow-hidden border border-white/25 bg-[#0F2942] shadow-lg flex flex-col items-center justify-center text-white p-2 text-center">
                  {cameraEnabled ? (
                    <>
                      <div className="w-8 h-8 rounded-full bg-[#0284C7]/40 border border-[#7DD3FC]/50 flex items-center justify-center text-xs font-bold">
                        You
                      </div>
                      <span className="text-[11px] text-slate-200 mt-1">
                        Self-View {micEnabled ? '· Mic On' : '· Muted'}
                      </span>
                    </>
                  ) : (
                    <>
                      <VideoOff className="w-4 h-4 text-slate-400" />
                      <span className="text-[11px] text-slate-300 mt-1">Camera Off</span>
                    </>
                  )}
                </div>
              </div>

              {/* Call Controls Dock */}
              <div className="px-5 py-4 bg-[#091B2C] border-t border-slate-800 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setMicEnabled((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    micEnabled
                      ? 'bg-slate-800 text-white hover:bg-slate-700'
                      : 'bg-rose-600 text-white hover:bg-rose-700'
                  }`}
                >
                  {micEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                  <span>{micEnabled ? 'Mute' : 'Unmute'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCameraEnabled((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    cameraEnabled
                      ? 'bg-slate-800 text-white hover:bg-slate-700'
                      : 'bg-rose-600 text-white hover:bg-rose-700'
                  }`}
                >
                  {cameraEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                  <span>{cameraEnabled ? 'Stop Video' : 'Start Video'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowSharedGuide((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    showSharedGuide
                      ? 'bg-[#0284C7] text-white'
                      : 'bg-slate-800 text-white hover:bg-slate-700'
                  }`}
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>{showSharedGuide ? 'Show Dentist' : 'Care Visual'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setChatOpen((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    chatOpen
                      ? 'bg-[#0284C7] text-white'
                      : 'bg-slate-800 text-white hover:bg-slate-700'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat &amp; Notes</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStage('ended')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 text-white text-xs sm:text-sm font-semibold hover:bg-rose-700 transition-colors"
                >
                  <PhoneOff className="w-4 h-4" />
                  <span>End Call</span>
                </button>
              </div>
            </div>

            {/* In-Call Chat & Clinical Notes Side Panel */}
            {chatOpen && (
              <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 flex flex-col overflow-hidden min-h-[540px]">
                <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0F2942]">
                      Consultation Chat &amp; Notes
                    </h3>
                    <p className="text-xs text-slate-500">Interactive simulated session chat</p>
                  </div>
                </div>

                <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[370px] bg-[#F8FAFC]">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.sender === 'patient' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                          msg.sender === 'patient'
                            ? 'bg-[#0F2942] text-white'
                            : 'bg-white border border-slate-200 text-[#0F2942]'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[11px] text-slate-400 mt-1 tabular-nums">
                        {msg.sender === 'patient' ? 'You' : selectedDoctor.name} · {msg.time}
                      </span>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleSendMessage}
                  className="p-3.5 border-t border-slate-200 bg-white flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask about sensitivity, aligners, or aftercare..."
                    aria-label="Send message in consultation chat"
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="w-10 h-10 rounded-lg bg-[#0F2942] text-white flex items-center justify-center hover:bg-[#173A5E] transition-colors shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </aside>
            )}
          </div>
        )}

        {/* STAGE 4: POST-CALL SUMMARY */}
        {stage === 'ended' && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-6"
          >
            <div className="flex items-start gap-4 pb-6 border-b border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-[#D1FAE5] text-[#059669] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="font-mono text-xs font-semibold text-[#0284C7] tabular-nums">
                  Simulation Duration · {formatDuration(callSeconds)}
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2942] mt-1">
                  Telehealth Session Summary (Demo)
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Simulated consultation with {selectedDoctor.name} regarding {selectedTopic.label}.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2.5">
              <div className="text-xs font-semibold text-[#059669]">
                Recommended Preventive Guidance
              </div>
              <p className="text-sm text-[#0F2942] leading-relaxed">{selectedTopic.careNote}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStage('lobby')}
                className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-[#0F2942] hover:bg-slate-50 transition-colors"
              >
                Restart Telehealth Demo
              </button>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('routine')}
                  className="px-4 py-2.5 rounded-lg bg-[#E0F2FE] text-[#0F2942] text-sm font-semibold hover:bg-[#BAE6FD] transition-colors"
                >
                  Open Daily Routine
                </button>
                <button
                  type="button"
                  onClick={() => onBookTelehealth(selectedDoctor.id)}
                  className="px-5 py-2.5 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5E] transition-colors"
                >
                  Schedule Real-Time Follow-Up
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
