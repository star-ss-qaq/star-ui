<template>
	<div
		:class="[
			'star-ui-notification',
			'su-notification',
			`star-ui-notification--${status}`,
		]"
		@transitionend="handleTransitionEnd"
	>
		<div class="star-ui-notification--header">
			<div
				v-if="theme"
				:class="`star-ui-notification--icon star-ui-color-bg-${theme}`"
			></div>
			<h4 class="star-ui">
				{{ title }}
			</h4>
			<IconClose
				v-if="closeable"
				class="star-ui-notification--close"
				@click="close"
			/>
		</div>
		<div class="star-ui-notification--body" v-if="message">
			<template v-if="typeof message === 'string'">{{ message }}</template>
			<component :is="message" v-else />
		</div>
	</div>
</template>
<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { NotificationProp } from "./types";
import { IconClose } from "../../../icons";

const {
	title,
	message,
	theme,
	closeable = true,
	duration = 10000,
} = defineProps<NotificationProp>();
const emit = defineEmits<{ (ev: "closed"): void }>();
const status = ref<"before-open" | "opening" | "opened" | "closing" | "closed">(
	"before-open",
);
watch(status, (v) => {
	v === "closed" && emit("closed");
});
function close() {
	status.value = "closing";
	emit("closed");
}
onMounted(() => {
	setTimeout(() => {
		status.value = "opening";
		duration > 0 && setTimeout(close, duration);
	});
});
function handleTransitionEnd() {
	switch (status.value) {
		case "closing":
			status.value = "closed";
			break;
		case "opening":
			status.value = "opened";
			break;
	}
}
</script>
<style>
.star-ui-layer--notification {
	top: 0;
	right: 0;
}
.star-ui-notification {
	background-color: var(--star-ui-background-color-primary);
	width: 280px;
	max-width: 100%;
	border: 1px solid var(--star-ui-border-color-base);
	border-radius: var(--star-ui-border-radius-base);
	transition: all 0.5s;
	box-shadow: 0 0 5px var(--star-ui-border-color-base);
}
.star-ui-notification--before-open,
.star-ui-notification--closing,
.star-ui-notification--closed {
	opacity: 0;
	transform: translateX(100%);
}
.star-ui-notification--opening,
.star-ui-notification--opened {
	opacity: 1;
	transform: translateX(0);
}
.star-ui-notification--header {
	padding: var(--star-ui-default-padding);
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: var(--star-ui-default-padding);
}
.star-ui-notification--header > h4 {
	flex: 1;
}
.star-ui-notification--body {
	padding: var(--star-ui-default-padding);
}
.star-ui-notification--icon {
	display: inline-block;
	width: 1em;
	height: 1em;
	border-radius: 500px;
	background-color: var(--bg-color);
}
.star-ui-notification--close {
	cursor: pointer;
}
</style>
