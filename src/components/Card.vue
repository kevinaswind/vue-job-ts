<script setup lang="ts">
withDefaults(
    defineProps<{
        bg?: string;
    }>(),
    {
        bg: "bg-gray-100",
    },
);
</script>

<template>
    <div :class="`${bg} p-6 rounded-lg shadow-md`">
        <slot></slot>
    </div>
</template>
