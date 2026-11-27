<template>
	<Button theme="primary" loading @click="handleClick">loading</Button>
	<Button theme="primary" @click="handleClick">loading with click event</Button>
</template>
<script setup lang="ts">
import Button from "../button.vue";
function handleClick() {
	console.log("被点击");
	return new Promise((r) => setTimeout(r, 1000));
}
</script>
