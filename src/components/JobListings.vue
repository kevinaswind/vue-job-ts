<script setup lang="ts">
import { onMounted, reactive } from "vue";
import JobListing from "./JobListing.vue";
import type { Job } from "../types/app";
import axios from "axios";
// @ts-ignore
import { PulseLoader } from "vue-spinner";

const state = reactive({
    jobs: [] as Job[],
    isLoading: false,
});

const fetchJobs = async () => {
    try {
        state.isLoading = true;
        const response = await axios.get("/api/jobs");
        state.jobs = response.data;
    } catch (error) {
        console.error(error);
    } finally {
        state.isLoading = false;
    }
};

onMounted(() => {
    fetchJobs();
});

const props = withDefaults(
    defineProps<{
        limit?: number;
        showButton?: boolean;
    }>(),
    {
        showButton: false,
    },
);
</script>

<template>
    <section class="bg-green-50 px-4 py-10">
        <div class="container-xl lg:container m-auto">
            <h2 class="text-3xl font-bold text-green-500 mb-6 text-center">
                Browse Jobs
            </h2>
            <!-- Show spinner while isLoading is true -->
            <div v-if="state.isLoading" class="flex justify-center my-10">
                <PulseLoader :loading="state.isLoading" color="#16a34a" />
            </div>
            <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <JobListing
                    v-for="job in state.jobs.slice(
                        0,
                        limit || state.jobs.length,
                    )"
                    :key="job.id"
                    :job="job"
                />
            </div>
        </div>
    </section>
    <section v-if="showButton" class="m-auto max-w-lg my-10 px-6">
        <RouterLink
            to="/jobs"
            class="block bg-black text-white text-center py-4 px-6 rounded-xl hover:bg-gray-700"
            >View All Jobs</RouterLink
        >
    </section>
</template>
