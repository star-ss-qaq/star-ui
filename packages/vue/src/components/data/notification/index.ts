import { createLayerElFn } from "../../../utils/m-layer";
import Notification from "./notification.vue";
import { NotificationProp } from "./types";

export const notification = createLayerElFn<NotificationProp>(
	"notification",
	Notification,
	(prop, close) => ({ ...prop, onClosed: close }),
);
