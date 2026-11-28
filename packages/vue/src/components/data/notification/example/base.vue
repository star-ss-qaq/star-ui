<template>
	<Button @click="notification({ title: '你好' })"> 打开只有标题 </Button>
	<Button @click="notification({ title: '你好', message: '这是一条测试通知' })">
		打开普通
	</Button>
	<Button @click="notification({ title: '你好', duration: 0 })">
		打开不会自动关闭
	</Button>
	<Button @click="notification({ title: '你好', closeable: false })">
		打开不可手动关闭
	</Button>
	<Button @click="notification({ title: '错误', theme: 'warning' })">
		打开状态
	</Button>
</template>

<script setup lang="ts">
import { Button, notification } from "@thestarweb/ui";
</script>
<style scoped>
.su-button + .su-button {
	margin-left: 5px;
}
</style>
