<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHead } from '@vueuse/head'
import { useJsonLd } from '../utils/jsonld'
import quizzes from '../data/quizzes'
import { useQuizStore } from '../stores/quiz'
import type { Quiz } from '../types'
import ProgressBar from '../components/ProgressBar.vue'
import LikertGroup from '../components/LikertGroup.vue'

const route = useRoute()
const router = useRouter()
const slug = route.params.slug as string
const quiz = quizzes.find(q => q.slug === slug) as Quiz
if (!quiz) router.replace('/')

useHead({ title: `診断｜${quiz?.title || ''}` })
useJsonLd({
  "@context":"https://schema.org","@type":"BreadcrumbList",
  "itemListElement":[
    {"@type":"ListItem","position":1,"name":"ホーム","item":(import.meta.env.VITE_SITE_URL||'https://YOUR-DOMAIN.example')+"/"},
    {"@type":"ListItem","position":2,"name":"診断","item":(import.meta.env.VITE_SITE_URL||'https://YOUR-DOMAIN.example')+`/quiz/${slug}`}
  ]
})

const store = useQuizStore()
store.load()
store.start(slug)

const currentIndex = ref(store.progress[slug] || 0)
const total = quiz.questions.length
const currentQ = computed(()=> quiz.questions[currentIndex.value])

const isAnswered = computed(()=>{
  const q:any = currentQ.value; const a = store.answers[slug]?.[q.id];
  if(q.type==='likert') return typeof a === 'number'
  if(q.type==='single') return typeof a === 'string' && a.length>0
  if(q.type==='multi') return Array.isArray(a) && a.length>0
  return false
})

function setAnswer(v: any) { store.setAnswer(slug, currentQ.value.id, v) }
function next() {
  if (!isAnswered.value) return
  if (currentIndex.value < total - 1) { currentIndex.value++; store.setProgress(slug, currentIndex.value) }
  else { store.finish(); router.push(`/result/${slug}`) }
}
function prev() { if (currentIndex.value > 0) currentIndex.value--; store.setProgress(slug, currentIndex.value) }
</script>
<template>
  <div>
    <ProgressBar :i="currentIndex+1" :n="total" class="mb-3" />
    <v-card class="rounded-xl">
      <v-card-text>
        <div class="text-subtitle-1 font-weight-bold mb-2">{{ currentQ.title }}</div>

        <div v-if="currentQ.type==='likert'">
          <LikertGroup
            :name="currentQ.id"
            :min="currentQ.likertScale?.min || 1"
            :max="currentQ.likertScale?.max || 4"
            :labels="currentQ.likertScale?.labels"
            :model-value="(store.answers[slug]?.[currentQ.id] as number)||null"
            @update:modelValue="setAnswer"
          />
        </div>

        <div v-else-if="currentQ.type==='single'">
          <div class="d-flex flex-column" style="gap:8px;">
            <v-btn
              v-for="c in currentQ.choices"
              :key="c.id"
              variant="tonal"
              :color="(store.answers[slug]?.[currentQ.id]===c.id)?'primary':undefined"
              style="justify-content:flex-start; width:100%"
              @click="setAnswer(c.id)"
            >
              {{ c.label }}
            </v-btn>
          </div>
        </div>
      </v-card-text>
    </v-card>

    <div class="d-flex justify-space-between align-center mt-3">
      <v-btn variant="text" @click="prev" :disabled="currentIndex===0">戻る</v-btn>
      <v-btn color="primary" @click="next" :disabled="!isAnswered">{{ currentIndex===total-1 ? '結果を見る' : '次へ' }}</v-btn>
    </div>
    <div class="text-error text-caption mt-2" v-if="!isAnswered">この設問に回答してください。</div>
  </div>
</template>
