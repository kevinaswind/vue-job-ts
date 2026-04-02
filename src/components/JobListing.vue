<script setup lang="ts">
import { MapPin } from "@lucide/vue";
import { computed, ref } from "vue";
import type { Job } from "../types/app";

const props = defineProps<{
    job: Job;
}>();

const showFullDescription = ref(false);

const toggleDescription = () => {
    showFullDescription.value = !showFullDescription.value;
};

const truncatedDescription = computed(() => {
    let description = props.job.description;
    if (!showFullDescription.value) {
        description = description.slice(0, 100) + "...";
    }
    return description;
});
</script>

<template>
    <div class="bg-white rounded-xl shadow-md relative">
        <div class="p-4">
            <div class="mb-6">
                <div class="text-gray-600 my-2">{{ job.type }}</div>
                <h3 class="text-xl font-bold">
                    {{ job.title }}
                </h3>
            </div>

            <div class="mb-5">
                {{ truncatedDescription }}
                <button @click="toggleDescription" class="text-blue-500 ml-2">
                    {{ showFullDescription ? "Show Less" : "Show More" }}
                </button>
            </div>

            <h3 class="text-green-500 mb-2">{{ job.salary }}</h3>

            <div class="border border-gray-100 mb-5"></div>

            <div class="flex flex-col lg:flex-row justify-between mb-4">
                <div class="text-orange-700 mb-3">
                    <MapPin class="inline-block mr-1" />
                    {{ job.location }}
                </div>
                <a
                    :href="`jobs/${job.id}`"
                    class="h-9 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-center text-sm"
                >
                    Read More
                </a>
            </div>
        </div>
    </div>
</template>
