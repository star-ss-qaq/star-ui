<template>
	<component
		:is="dynComp.tag"
		v-bind="dynComp.prop"
		:class="[
			'star-ui',
			'su-container',
			'star-ui-container',
			'star-ui-button',
			'su-button',
			`star-ui-color-bg-${theme}`,
			`star-ui-size-${size}`,
		]"
		@click="handleClick"
	>
		<icon-loading v-if="loading" class="star-ui-button--loading" />
		<slot></slot>
	</component>
</template>
<script setup lang="tsx">
import { computed, ref } from "vue";
import { Size, ThemeColor } from "../../../types";
import { IconLoading } from "../../../icons";
const {
	size = "medium",
	theme = "default",
	disabled = false,
	href,
	loading: userLoading,
	onClick,
} = defineProps<{
	size?: Size;
	theme?: "default" | ThemeColor;
	disabled?: boolean;
	href?: string;
	loading?: boolean;
	onClick?: ((ev: MouseEvent) => any) | ((ev: MouseEvent) => any)[];
}>();
const dynComp = computed(() => {
	if (href && !disabled) {
		return { tag: "a", prop: { href } };
	}
	return { tag: "button", prop: { disabled } };
});
const localLoading = ref(false);
const loading = computed(() => userLoading || localLoading.value);
const emit = defineEmits<{ (ev: "click", e: MouseEvent) }>();

function warpOnClick(e: MouseEvent) {
	if (Array.isArray(onClick)) {
		const ret = onClick.map((i) => i(e)).filter((i) => i instanceof Promise);
		if (ret.length > 0) {
			return Promise.all(ret);
		}
		return null;
	}
	return onClick?.(e);
}

async function handleClick(e: MouseEvent) {
	if (loading.value || disabled) return;
	const ret = warpOnClick(e);
	if (ret instanceof Promise) {
		localLoading.value = true;
		ret.finally(() => (localLoading.value = false));
	}
}
</script>

<style>
.star-ui-button {
	cursor: pointer;
	--main-color: var(--star-ui-background-color-primary);
	--button-bg-color: var(--bg-color);
	--button-text-color: var(--text-color);
	--button-border-color: var(--bg-color, var(--star-ui-border-color-bold));
	background: var(--button-bg-color);
	color: var(--button-text-color);
	border-color: var(--button-border-color);
	text-align: center;
}
a.star-ui-button {
	text-decoration: none;
}
.star-ui-button.star-ui-color-bg-default {
	--button-border-color: var(--star-ui-border-color-bold);
}

.star-ui-button:hover {
	background-color: hsl(
		from var(--button-bg-color) h calc(1.1 * s) calc(0.95 * l) / alpha
	);
	color: hsl(
		from var(--button-text-color) h calc(1.1 * s) calc(0.95 * l) / alpha
	);
	border-color: hsl(
		from var(--button-border-color) h calc(1.1 * s) calc(0.95 * l) / alpha
	);
}
.star-ui-button:active {
	background-color: hsl(from var(--button-bg-color) h calc(1.2 * s) l / alpha);
	color: hsl(from var(--button-text-color) h calc(1.2 * s) l / alpha);
	border-color: hsl(
		from var(--button-border-color) h calc(1.2 * s) calc(0.9 * l) / alpha
	);
}
.star-ui-button[disabled] {
	background-color: color-mix(
		in srgb,
		var(--button-bg-color),
		var(--star-ui-disabled-color)
	);
	color: color-mix(
		in srgb,
		var(--button-text-color),
		var(--star-ui-disabled-color)
	);
	border-color: color-mix(
		in srgb,
		var(--button-border-color),
		var(--star-ui-disabled-color)
	);
	cursor: not-allowed;
}
.star-ui-button--loading {
	margin-right: 0.2em;
}
</style>
