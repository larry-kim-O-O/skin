
<script setup lang="ts">
type Item = { id: string; name: string; note: string; tags: string[]; image?: string; link?: string };
defineProps<{ items: Item[]; title?: string }>();
</script>
<template>
  <div class="my-4">
    <div class="text-subtitle-1 font-weight-bold mb-2">{{ title || 'おすすめアイテム' }}</div>
    <div class="d-flex flex-column" style="gap:12px">
      <v-card
        v-for="p in items"
        :key="p.id"
        class="rounded-xl rec-card"
        variant="outlined"
        :href="p.link"
        target="_blank"
        rel="noopener"
        hover
      >
        <v-card-text class="d-flex" style="gap:12px; align-items:flex-start;">
          <div class="thumb" v-if="p.image">
            <img loading="lazy" :src="p.image" :alt="p.name" width="80" height="80" style="border-radius:12px; object-fit:cover;" />
          </div>
          <div class="flex-1" style="min-width:0">
            <div class="text-body-1 font-weight-bold line-clamp-2">{{ p.name }}</div>
            <div v-if="p.note" class="text-caption text-medium-emphasis mt-1 line-clamp-2">{{ p.note }}</div>
            <div class="mt-2 hashtag-row">
              <span v-for="t in p.tags" :key="t" class="hashtag">#{{ t }}</span>
            </div>
          </div>
          <v-icon class="ml-auto">mdi-open-in-new</v-icon>
        </v-card-text>
      </v-card>
    </div>
  </div>
</template>
<style scoped>
.rec-card { transition: transform .15s ease; }
.rec-card:hover { transform: translateY(-2px); }
.hashtag-row { display:flex; gap:8px; flex-wrap:wrap; }
.hashtag { font-size: 11px; opacity: .8; background: #f4f4ff; padding: 2px 8px; border-radius: 999px; }
.line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
</style>
