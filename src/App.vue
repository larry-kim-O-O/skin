
<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>
<template>
  <v-app>
    <v-main>
      <div class="container-480 pa-4">
        <header class="d-flex align-center justify-space-between mb-2">
          <RouterLink to="/" class="text-decoration-none">
            <div class="text-h6 font-weight-bold">SKIN CHECK</div>
          </RouterLink>
        </header>
        <transition name="fade" mode="out-in" enter-active-class="animate__animated animate__fadeIn">
          <RouterView />
        </transition>
      </div>
    </v-main>
  </v-app>
</template>
