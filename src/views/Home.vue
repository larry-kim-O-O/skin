<script setup lang="ts">
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { useHead } from '@vueuse/head';
import { useJsonLd } from '../utils/jsonld';

const router = useRouter();
const { t } = useI18n();

useHead({ title: 'ホーム｜スキン診断' })
useJsonLd({
  "@context":"https://schema.org",
  "@type":"WebSite",
  "name":"SKIN CHECK",
  "url": (import.meta.env.VITE_SITE_URL || 'https://YOUR-DOMAIN.example'),
  "inLanguage":"ja-JP"
})
useJsonLd({
  "@context":"https://schema.org",
  "@type":"FAQPage",
  "mainEntity":[
    {"@type":"Question","name":"バウマン診断は無料ですか？","acceptedAnswer":{"@type":"Answer","text":"無料でご利用いただけます。ブラウザ内に進捗が保存され、途中再開も可能です。"}},
    {"@type":"Question","name":"結果のおすすめ商品はどう選ばれますか？","acceptedAnswer":{"@type":"Answer","text":"診断結果のタイプに合う成分・処方を優先して表示します。価格・在庫はリンク先をご確認ください。"}},
    {"@type":"Question","name":"医療的な診断ですか？","acceptedAnswer":{"@type":"Answer","text":"本サービスは教育目的であり、医療的助言ではありません。気になる症状は医療機関へご相談ください。"}}
  ]
})
</script>
<template>
  <section class="my-4">
    <v-card class="rounded-xl pa-4 mb-4" elevation="2">
      <div class="text-h6 font-weight-bold mb-1">{{ t('app.title') }}</div>
      <div class="text-body-2 mb-3">{{ t('app.tagline') }}</div>
    </v-card>
    <v-row>
      <v-col cols="12">
        <v-card class="rounded-xl" variant="tonal" @click="router.push('/quiz/baumann-35')" role="button" tabindex="0">
          <v-card-text class="d-flex justify-space-between align-center">
            <div>
              <div class="text-subtitle-1 font-weight-bold">バウマン肌タイプ診断（35問・正式）</div>
              <div class="text-caption">より精密な長文テスト</div>
            </div>
            <v-icon>mdi-chevron-right</v-icon>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12">
        <v-card class="rounded-xl" variant="tonal" @click="router.push('/quiz/baumann-16')" role="button" tabindex="0">
          <v-card-text class="d-flex justify-space-between align-center">
            <div>
              <div class="text-subtitle-1 font-weight-bold">バウマン肌タイプ診断（16問・簡易）</div>
              <div class="text-caption">短時間で手早く傾向把握</div>
            </div>
            <v-icon>mdi-chevron-right</v-icon>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12">
        <v-card class="rounded-xl" variant="tonal" @click="router.push('/quiz/personal-color')" role="button" tabindex="0">
          <v-card-text class="d-flex justify-space-between align-center">
            <div>
              <div class="text-subtitle-1 font-weight-bold">パーソナルカラー自己診断</div>
              <div class="text-caption">ウォーム/クールの簡易判定</div>
            </div>
            <v-icon>mdi-chevron-right</v-icon>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
    <v-card class="rounded-xl pa-4 mt-4" variant="outlined">
      <div class="text-subtitle-1 font-weight-bold mb-2">よくある質問</div>
      <ul class="text-body-2">
        <li class="mb-1">バウマン診断は無料ですか？ — はい、無料です。進捗はブラウザに保存されます。</li>
        <li class="mb-1">おすすめ商品は？ — 診断結果タイプに基づき、低刺激・相性の良いカテゴリから表示します。</li>
        <li>医療的な診断？ — いいえ。気になる症状は医療機関へご相談ください。</li>
      </ul>
    </v-card>
  </section>
</template>
