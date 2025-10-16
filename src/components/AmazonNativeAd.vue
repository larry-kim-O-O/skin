<template>
  <!-- 아마존 위젯이 렌더링될 자리 -->
  <div ref="slotEl"></div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue";

const props = defineProps<{
  trackingId: string; // 예: 'yourtag-22'
  asins: string[]; // 예: ['B0C1XXXXXX','B0B2YYYYYY','B09ZZZZZZZ']
  region?: "JP" | "US" | "UK" | "DE" | "FR" | "IT" | "ES" | "CA";
}>();

const slotEl = ref<HTMLDivElement | null>(null);
let injectedScript: HTMLScriptElement | null = null;

onMounted(() => {
  const w = window as any;

  // 아마존 위젯 설정 (window 전역 변수)
  w.amzn_assoc_ad_type = "smart";
  w.amzn_assoc_marketplace = "amazon";
  w.amzn_assoc_region = props.region || "JP";
  w.amzn_assoc_placement = "adunit0";
  w.amzn_assoc_tracking_id = props.trackingId;
  w.amzn_assoc_ad_mode = "manual";
  w.amzn_assoc_asins = props.asins.join(",");
  w.amzn_assoc_design = "in_content";

  // 스크립트 주입
  injectedScript = document.createElement("script");
  // JP도 z-na로 동작합니다. 파라미터로 MarketPlace=JP를 반드시 전달
  injectedScript.src =
    "//z-na.amazon-adsystem.com/widgets/onejs?MarketPlace=" +
    (props.region || "JP");
  injectedScript.async = true;

  // mount 위치에 삽입
  slotEl.value?.appendChild(injectedScript);
});

onBeforeUnmount(() => {
  // 스크립트 제거 (라우팅 전환 시 중복 주입 방지)
  if (injectedScript && injectedScript.parentNode) {
    injectedScript.parentNode.removeChild(injectedScript);
  }
  injectedScript = null;

  // window 설정값 정리(선택)
  const w = window as any;
  delete w.amzn_assoc_ad_type;
  delete w.amzn_assoc_marketplace;
  delete w.amzn_assoc_region;
  delete w.amzn_assoc_placement;
  delete w.amzn_assoc_tracking_id;
  delete w.amzn_assoc_ad_mode;
  delete w.amzn_assoc_asins;
  delete w.amzn_assoc_design;

  // 랜더된 위젯 DOM 비우기(선택)
  if (slotEl.value) slotEl.value.innerHTML = "";
});
</script>
