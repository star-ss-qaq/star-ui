<template>
	<div class="box">
		<Page :menu="menu">
			<div class="star-ui star-ui-container">这里是页面的内容</div>
			<template #headerRight> 用户未登录 </template>
		</Page>
	</div>
</template>

<script setup lang="ts">
import { Page, MenuItem } from "@thestarweb/ui";
const menu: MenuItem[] = [
	{
		title: "hello",
	},
];
</script>
<style scoped>
.box {
	border: 1px solid #888;
}
</style>
