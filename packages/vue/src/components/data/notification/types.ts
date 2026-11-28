import { VNode } from "vue";
import { ThemeColor } from "../../../types";

export interface NotificationProp {
	title: string;
	message?: string | VNode | (() => VNode);
	closeable?: boolean;
	duration?: number;
	theme?: ThemeColor;
}
