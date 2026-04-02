import { createRouter, createWebHistory } from "vue-router";

import HomeView from "../view/HomeView.vue";
import JobsView from "../view/JobsView.vue";

const routes = [
    { path: "/", component: HomeView },
    { path: "/jobs", component: JobsView },
    {
        path: "/jobs/create",
        component: () => import("../view/JobCreateView.vue"),
    },
    { path: "/jobs/:id", component: () => import("../view/JobView.vue") },
    { path: "/:pathMatch(.*)*", component: () => import("../view/404.vue") },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
