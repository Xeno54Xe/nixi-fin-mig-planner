import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const questions = [
  { q: 'Does your upstream ISP / provider support IPv6?', pts: 20 },
  { q: 'Are your core routers and firewalls IPv6-capable (manufactured after 2015)?', pts: 20 },
  { q: 'Have any of your IT staff received IPv6 training?', pts: 20 },
  { q: 'Do you have IPv6 addresses allocated (from IRINN or your ISP)?', pts: 20 },
  { q: 'Have you tested any of your applications or services with IPv6?', pts: 20 },
]

function getResult(score) {
  if (score <= 20) return {
    label: 'NOT READY',
    color: '#ff4050',
    text: 'Start with NIXI Academy IPv6 training and request an IRINN allocation.',
    link: 'https://training.nixi.in',
    linkLabel: 'NIXI Academy →',
  }
  if (score <= 40) return {
    label: 'EARLY STAGE',
    color: '#ff6b35',
    text: 'Some groundwork done. Focus on hardware readiness and staff training next.',
    link: 'https://irinn.in',
    linkLabel: 'Get IRINN allocation →',
  }
  if (score <= 60) return {
    label: 'PARTIAL READINESS',
    color: '#ffb340',
    text: 'Infrastructure partially ready. Plan a dual-stack pilot in a test segment.',
    link: '/planner',
    linkLabel: 'Open Migration Planner →',
  }
  if (score <= 80) return {
    label: 'MOSTLY READY',
    color: '#00d4aa',
    text: 'Good foundation. Use the Migration Planner to estimate your budget and timeline.',
    link: '/planner',
    linkLabel: 'Open Migration Planner →',
  }
  return {
    label: 'READY',
    color: '#00d4aa',
    text: "You're prepared for full deployment. Focus on application testing and cutover planning.",
    link: '/planner',
    linkLabel: 'Plan your cutover →',
  }
}

export default function ReadinessQuiz() {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({}) // idx → true/false
  const [direction, setDirection] = useState(1)
  const [finished, setFinished] = useState(false)

  const score = Object.values(answers).filter(Boolean).length * 20

  function answer(val) {
    setAnswers(a => ({ ...a, [current]: val }))
    if (current < questions.length - 1) {
      setDirection(1)
      setTimeout(() => setCurrent(c => c + 1), 200)
    } else {
      setFinished(true)
    }
  }

  function back() {
    if (current > 0) {
      setDirection(-1)
      setCurrent(c => c - 1)
    }
  }

  function reset() {
    setAnswers({})
    setCurrent(0)
    setFinished(false)
    setDirection(1)
  }

  const result = getResult(score)

  return (
    <div>
      <div className="text-xs mb-4 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.08em' }}>
        // IPv6 READINESS QUICK QUIZ
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs mb-1">
          <span style={{ color: '#6a8aaa' }}>
            {finished ? 'COMPLETE' : `QUESTION ${current + 1} OF ${questions.length}`}
          </span>
          <span style={{ color: '#00d4aa' }}>{Object.keys(answers).length * 20} pts</span>
        </div>
        <div className="h-1 w-full" style={{ background: '#1e3050' }}>
          <div className="h-full transition-all duration-500"
            style={{ width: `${(Object.keys(answers).length / questions.length) * 100}%`, background: '#00d4aa' }} />
        </div>
        {/* Step dots */}
        <div className="flex gap-2 mt-2">
          {questions.map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full transition-colors"
              style={{
                background: i < Object.keys(answers).length ? '#00d4aa'
                  : i === current && !finished ? '#0088ff' : '#1e3050'
              }} />
          ))}
        </div>
      </div>

      {/* Question / result */}
      <div style={{ minHeight: '200px' }}>
        <AnimatePresence mode="wait">
          {!finished ? (
            <motion.div key={`q-${current}`}
              initial={{ opacity: 0, x: direction * 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 30 }}
              transition={{ duration: 0.2 }}>

              <div className="p-5 border mb-5" style={{ background: '#0a1220', borderColor: '#1e3050' }}>
                <div className="text-xs mb-2" style={{ color: '#334a66' }}>Q{current + 1}</div>
                <p className="text-sm leading-relaxed" style={{ color: '#dde8f5' }}>
                  {questions[current].q}
                </p>
              </div>

              <div className="flex gap-3">
                <button onClick={() => answer(true)}
                  className="flex-1 py-3 text-sm font-medium tracking-widest uppercase border-2 transition-all cursor-pointer"
                  style={{
                    background: answers[current] === true ? 'rgba(0,212,170,0.15)' : 'transparent',
                    borderColor: answers[current] === true ? '#00d4aa' : '#1e3050',
                    color: answers[current] === true ? '#00d4aa' : '#6a8aaa',
                  }}>
                  YES  +{questions[current].pts}
                </button>
                <button onClick={() => answer(false)}
                  className="flex-1 py-3 text-sm font-medium tracking-widest uppercase border-2 transition-all cursor-pointer"
                  style={{
                    background: answers[current] === false ? 'rgba(255,64,80,0.15)' : 'transparent',
                    borderColor: answers[current] === false ? '#ff4050' : '#1e3050',
                    color: answers[current] === false ? '#ff4050' : '#6a8aaa',
                  }}>
                  NO  +0
                </button>
              </div>

              <div className="flex justify-between mt-4">
                <button onClick={back} disabled={current === 0}
                  className="px-4 py-2 text-xs border uppercase tracking-widest"
                  style={{ borderColor: '#1e3050', color: current === 0 ? '#334a66' : '#6a8aaa', cursor: current === 0 ? 'not-allowed' : 'pointer' }}>
                  ← BACK
                </button>
              </div>
            </motion.div>

          ) : (
            <motion.div key="result"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}>

              <div className="p-5 border mb-4"
                style={{ background: '#0a1220', borderColor: result.color }}>
                <div className="text-xs mb-2" style={{ color: '#6a8aaa' }}>READINESS SCORE</div>
                <div className="text-5xl font-semibold mb-2" style={{ color: result.color }}>
                  {score}<span className="text-2xl">/100</span>
                </div>
                <div className="text-base font-medium mb-2" style={{ color: result.color }}>
                  {result.label}
                </div>
                <p className="text-sm" style={{ color: '#dde8f5' }}>{result.text}</p>
                {result.link.startsWith('http') ? (
                  <a href={result.link} target="_blank" rel="noopener noreferrer"
                    className="inline-block mt-3 text-xs border px-3 py-1"
                    style={{ borderColor: result.color, color: result.color }}>
                    {result.linkLabel}
                  </a>
                ) : (
                  <a href={result.link}
                    className="inline-block mt-3 text-xs border px-3 py-1"
                    style={{ borderColor: result.color, color: result.color }}>
                    {result.linkLabel}
                  </a>
                )}
              </div>

              {/* Score breakdown */}
              <div className="p-4 border mb-4" style={{ background: '#0f1724', borderColor: '#1e3050' }}>
                <div className="text-xs mb-3" style={{ color: '#6a8aaa' }}>ANSWER BREAKDOWN</div>
                {questions.map((q, i) => (
                  <div key={i} className="flex items-start gap-3 py-1.5 border-b text-xs"
                    style={{ borderColor: '#1e3050' }}>
                    <span style={{ color: answers[i] ? '#00d4aa' : '#ff4050', flexShrink: 0 }}>
                      {answers[i] ? '✓' : '✗'}
                    </span>
                    <span style={{ color: '#6a8aaa' }}>{q.q}</span>
                  </div>
                ))}
              </div>

              <button onClick={reset}
                className="px-6 py-2 text-sm font-medium tracking-widest uppercase border"
                style={{ borderColor: '#1e3050', color: '#6a8aaa', cursor: 'pointer' }}>
                RETAKE QUIZ
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
