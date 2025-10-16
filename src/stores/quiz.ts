
import { defineStore } from 'pinia'
import type { Answer } from '../types'

type Progress = Record<string, number>
type Answers = Record<string, Record<string, Answer>>

interface State { answers: Answers; progress: Progress; startedAt?: string; finishedAt?: string }
const KEY = 'skinquiz_state_v1'

export const useQuizStore = defineStore('quiz', {
  state: (): State => ({ answers: {}, progress: {}, startedAt: undefined, finishedAt: undefined }),
  actions: {
    start(slug: string) { if (!this.startedAt) this.startedAt = new Date().toISOString(); if (!this.answers[slug]) this.answers[slug] = {}; this.save() },
    setAnswer(slug: string, qid: string, value: Answer) { if (!this.answers[slug]) this.answers[slug] = {}; this.answers[slug][qid] = value; this.save() },
    setProgress(slug: string, index: number) { this.progress[slug] = index; this.save() },
    finish() { this.finishedAt = new Date().toISOString(); this.save() },
    save() { localStorage.setItem(KEY, JSON.stringify(this.$state)) },
    load() { const raw = localStorage.getItem(KEY); if (raw) Object.assign(this.$state, JSON.parse(raw)) },
    clear() { localStorage.removeItem(KEY); this.$reset() }
  }
})
