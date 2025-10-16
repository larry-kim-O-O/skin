import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import Quiz from "../views/Quiz.vue";
import Result from "../views/Result.vue";

export const routes = [
  { path: "/", name: "home", component: Home, meta: { title: "ホーム" } },
  {
    path: "/quiz/:slug",
    name: "quiz",
    component: Quiz,
    meta: { title: "診断" },
  },
  {
    path: "/result/:slug",
    name: "result",
    component: Result,
    meta: { title: "結果" },
  },
  { path: "/:pathMatch(.*)*", redirect: "/" },
];

const router = createRouter({ history: createWebHistory(), routes });
router.afterEach((to) => {
  document.title = (to.meta?.title as string) || "スキン診断";
});
export default router;
