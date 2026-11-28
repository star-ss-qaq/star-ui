import {
	Component,
	createApp,
	Fragment,
	h,
	ref,
	Ref,
	shallowRef,
	VNode,
} from "vue";
import "./index.css";

const layers = new Map<string, Ref<VNode[]>>();
const removeEl = ref(new WeakSet<VNode>());
// const
export function renderToLayerDiv(layerName: string, content: VNode) {
	if (!layers.has(layerName)) {
		const div = document.createElement("div");
		div.className = `star-ui star-ui-layer su-layer star-ui-layer--${layerName} ${layerName}`;
		document.body.append(div);
		const data = shallowRef<VNode[]>([]);
		layers.set(layerName, data);
		createApp(() =>
			data.value.map((i) =>
				h(
					"div",
					{
						key: i.key || undefined,
						class: [
							"star-ui",
							"star-ui-layer--item",
							{ "star-ui-layer--item--is-removing": removeEl.value.has(i) },
						],
						onTransitionend(ev) {
							if (ev.currentTarget === ev.target) {
								layer.value = layer.value.filter((j) => i !== j);
							}
						},
					},
					i,
				),
			),
		).mount(div);
	}
	const layer = layers.get(layerName)!;
	layer.value = [...layer.value, content];
	return () => {
		removeEl.value.add(content);
	};
}
let i = 0;
export function createLayerElFn<P>(
	layerName: string,
	component: Component<P>,
	handleProp: (prop: P, close: () => void) => P,
) {
	return function (prop: P) {
		const close = renderToLayerDiv(
			layerName,
			h(component, {
				...(handleProp(prop, () => close()) as any),
				key: `auto${i++}`,
			}),
		);
	};
}
