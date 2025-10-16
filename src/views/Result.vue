<script setup lang="ts">
import AmazonAffiliateGrid from "@/components/AmazonAffiliateGrid.vue";
import { ref } from "vue";
const affiliateItems = ref([
  { url: "https://www.amazon.co.jp/dp/B0C1XXXXXX", title: "洗顔ブラシ" },
  "https://www.amazon.co.jp/dp/B0B2YYYYYY",
  { url: "https://www.amazon.co.jp/dp/B09ZZZZZZZ", title: "保湿クリーム" },
]);

import { useRoute, useRouter } from "vue-router";
import { useHead } from "@vueuse/head";
import { useJsonLd } from "../utils/jsonld";
import quizzes from "../data/quizzes";
import { useQuizStore } from "../stores/quiz";
import scoreQuiz from "../scoring/scoreQuiz";
import ProductRecommendations from "../components/ProductRecommendations.vue";
import { getRecommendations } from "../data/recommendations";

const route = useRoute();
const router = useRouter();
const slug = route.params.slug as string;
const quiz = quizzes.find((q) => q.slug === slug);
if (!quiz) router.replace("/");

const store = useQuizStore();
store.load();
const result = scoreQuiz(quiz!, store.answers[slug] || {});
const bucket = quiz?.resultBuckets.find((b) => b.id === result?.bucketId);
const items =
  quiz && result ? getRecommendations(quiz.slug, result.bucketId) : [];

useHead({ title: `結果｜${bucket?.label || ""}` });
const site = import.meta.env.VITE_SITE_URL || "https://YOUR-DOMAIN.example";
const productList = items
  .map((p, idx) => ({
    "@type": "Product",
    name: p.name,
    image: p.image,
    url: p.link,
  }))
  .filter((p) => p.url);
useJsonLd({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: productList.map((prod, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: prod,
  })),
});
useJsonLd({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: site + "/" },
    {
      "@type": "ListItem",
      position: 2,
      name: "結果",
      item: site + `/result/${slug}`,
    },
  ],
});
</script>
<template>
  <v-card class="rounded-xl">
    <v-card-text>
      <div class="text-h6 font-weight-bold mb-1">{{ bucket?.label }}</div>
      <div class="text-body-2 mb-3">{{ bucket?.description }}</div>
      <ProductRecommendations :items="items" title="あなたに合うおすすめ" />
      <div class="mt-4"><v-btn to="/" variant="tonal">ホームへ</v-btn></div>
    </v-card-text>
  </v-card>
</template>
