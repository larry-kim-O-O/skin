<template>
  <div>
    <div v-if="loading" class="text-sm text-gray-500">
      おすすめアイテム読み込み中…
    </div>
    <div v-else-if="error" class="text-sm text-red-600">{{ error }}</div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
      <a
        v-for="(item, i) in cards"
        :key="i"
        :href="item.link || item.source_url"
        target="_blank"
        rel="nofollow sponsored noopener"
        class="block rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition"
      >
        <div
          class="bg-gray-50 flex items-center justify-center"
          style="aspect-ratio: 16/9"
        >
          <img
            v-if="item.image"
            :src="item.image"
            :alt="item.title || '商品画像'"
            class="max-h-full max-w-full object-contain"
          />
          <div v-else class="text-xs text-gray-400 p-2">画像準備中</div>
        </div>
        <div class="p-3">
          <div class="text-sm font-medium line-clamp-2">
            {{ item.title || "おすすめ商品" }}
          </div>
          <div class="mt-2 text-[11px] text-gray-500">Amazon アソシエイト</div>
          <details v-if="debug" class="mt-2 text-[10px] text-gray-500">
            <summary>debug</summary>
            <div>asin: {{ item.asin }}</div>
            <div>
              tried:
              <pre class="whitespace-pre-wrap">{{ item.triedImages }}</pre>
            </div>
            <div>image: {{ item.image }}</div>
          </details>
        </div>
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, computed } from "vue";
import { buildAmazonCards, type AmazonInput } from "@/services/amazonClient";

const props = defineProps<{
  items: AmazonInput[]; // string or { url, title? }
}>();

const cards = ref<any[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
const debug = computed(
  () => (import.meta.env.VITE_AFFILIATE_DEBUG || "0") === "1"
);

async function run() {
  if (!props.items || props.items.length === 0) return;
  loading.value = true;
  error.value = null;
  try {
    cards.value = await buildAmazonCards(props.items);
    if (debug.value) console.log("[affiliate] cards", cards.value);
  } catch (e: any) {
    error.value = e?.message || "読み込み失敗";
  } finally {
    loading.value = false;
  }
}

onMounted(run);
watch(() => props.items, run);
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
