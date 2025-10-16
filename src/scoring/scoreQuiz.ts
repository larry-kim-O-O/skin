
import type { Quiz, Answer, ScoreResult } from '../types'

export function scoreSum(quiz: Quiz, answers: Record<string, Answer>): ScoreResult {
  let sum = 0
  for (const q of quiz.questions) { const v = answers[q.id]; if (typeof v === 'number') sum += v }
  const bucket = quiz.resultBuckets.find(b => b.range && sum >= b.range.min && sum <= b.range.max) || quiz.resultBuckets[0]
  return { bucketId: bucket.id }
}
export function scoreMap(quiz: Quiz, answers: Record<string, Answer>): ScoreResult {
  const tally: Record<string, number> = {}; const add = (tag: string, w=1)=> tally[tag]=(tally[tag]||0)+w
  for (const q of quiz.questions) {
    const v = answers[q.id]; const addTags=(id:string)=>{ const c=q.choices?.find(x=>x.id===id); if(c)(c.tags||[]).forEach(t=>add(t,c.weight??1)) }
    if (typeof v === 'string') addTags(v); if (Array.isArray(v)) v.forEach(addTags)
  }
  let best = Object.entries(tally).sort((a,b)=>b[1]-a[1])[0]?.[0] || quiz.resultBuckets[0].id
  if (!quiz.resultBuckets.find(b=>b.id===best)) best = quiz.resultBuckets[0].id
  return { bucketId: best }
}
export function scoreBaumann16(quiz: Quiz, answers: Record<string, Answer>): ScoreResult {
  const t: Record<string, number> = {D:0,O:0,S:0,R:0,P:0,N:0,W:0,T:0}
  for (const q of quiz.questions as any[]) {
    const v = answers[q.id]
    if (typeof v === 'number' && q.axis && q.towards && q.likertScale) {
      const min = q.likertScale.min ?? 1, max = q.likertScale.max ?? 4
      const mid = (min + max) / 2, delta = v - mid
      const target = q.towards as keyof typeof t
      const opp = ({D:'O',O:'D',S:'R',R:'S',P:'N',N:'P',W:'T',T:'W'} as any)[target] as keyof typeof t
      const mag = Math.abs(delta); if (delta>0) t[target]+=mag; else if (delta<0) t[opp]+=mag
    } else {
      const addTags=(id:string)=>{ const c=q.choices?.find((x:any)=>x.id===id); if(c)(c.tags||[]).forEach((k:string)=>{ if (k in t) t[k as keyof typeof t]+=c.weight??1 }) }
      if (typeof v==='string') addTags(v); if (Array.isArray(v)) v.forEach(addTags)
    }
  }
  const pick = (a: "D"|"S"|"P"|"W", b: "O"|"R"|"N"|"T") => (t[a] >= t[b] ? a : b)
  const code = pick("D","O") + pick("S","R") + pick("P","N") + pick("W","T")
  const bucket = quiz.resultBuckets.find(b => b.id === code) || quiz.resultBuckets[0]
  return { bucketId: bucket.id, tagTallies: t }
}
export default function scoreQuiz(quiz: Quiz, answers: Record<string, Answer>): ScoreResult {
  if (quiz.scoring === 'sum') return scoreSum(quiz, answers)
  if (quiz.scoring === 'map') return scoreMap(quiz, answers)
  if (quiz.scoring === 'baumann16') return scoreBaumann16(quiz, answers)
  return scoreSum(quiz, answers)
}
