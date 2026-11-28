import { Page } from "../../vue/src/index";
import { createApp } from "vue";
import App from "./App.vue";
// createApp(Page, {
// 	menu: [
// 		{
// 			name: "string",
// 			path: "string",
// 			title: "string",
// 			children: [
// 				{
// 					name: "string",
// 					path: "string",
// 					title: "string",
// 				},
// 			],
// 		},
// 	],
// }).mount("#app");
createApp(App).mount("#app");
