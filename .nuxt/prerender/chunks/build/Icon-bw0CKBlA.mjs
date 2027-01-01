import { e as useNuxtApp, d as defineAppConfig } from './server.mjs';
import { useSSRContext, defineComponent, ref, computed, watch, withAsyncContext, unref, mergeProps, createVNode, resolveDynamicComponent, toRef, isRef } from 'file:///Users/icon/ico/lumanewsletter/node_modules/vue/index.mjs';
import { klona } from 'file:///Users/icon/ico/lumanewsletter/node_modules/klona/dist/index.mjs';
import { defuFn } from 'file:///Users/icon/ico/lumanewsletter/node_modules/defu/dist/defu.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderVNode, ssrInterpolate } from 'file:///Users/icon/ico/lumanewsletter/node_modules/vue/server-renderer/index.mjs';
import { Icon as Icon$1 } from 'file:///Users/icon/ico/lumanewsletter/node_modules/@iconify/vue/dist/offline.mjs';
import { loadIcon } from 'file:///Users/icon/ico/lumanewsletter/node_modules/@iconify/vue/dist/iconify.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/ofetch/dist/node.mjs';
import '../_/renderer.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/h3/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/devalue/index.js';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/ufo/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/@unhead/ssr/dist/index.mjs';
import '../runtime.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/destr/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/unenv/runtime/fetch/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/hookable/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/scule/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/ohash/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/unstorage/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/unstorage/drivers/fs.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/unstorage/drivers/fs-lite.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/unstorage/drivers/lru-cache.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/radix3/dist/index.mjs';
import 'node:fs';
import 'node:url';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/pathe/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/unhead/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/@unhead/shared/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/unctx/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/vue-router/dist/vue-router.node.mjs';

const cfg0 = defineAppConfig({
  nuxtIcon: {
    aliases: {
      person: "mdi:account",
      menu: "mdi:menu"
    }
  }
});
const inlineConfig = {
  "nuxt": {
    "buildId": "eaf80596-c7ed-4401-b7ed-b01bbfcfb554"
  }
};
const __appConfig = /* @__PURE__ */ defuFn(cfg0, inlineConfig);
function useAppConfig() {
  const nuxtApp = useNuxtApp();
  if (!nuxtApp._appConfig) {
    nuxtApp._appConfig = klona(__appConfig);
  }
  return nuxtApp._appConfig;
}
const useStateKeyPrefix = "$s";
function useState(...args) {
  const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
  if (typeof args[0] !== "string") {
    args.unshift(autoKey);
  }
  const [_key, init] = args;
  if (!_key || typeof _key !== "string") {
    throw new TypeError("[nuxt] [useState] key must be a string: " + _key);
  }
  if (init !== void 0 && typeof init !== "function") {
    throw new Error("[nuxt] [useState] init must be a function: " + init);
  }
  const key = useStateKeyPrefix + _key;
  const nuxtApp = useNuxtApp();
  const state = toRef(nuxtApp.payload.state, key);
  if (state.value === void 0 && init) {
    const initialValue = init();
    if (isRef(initialValue)) {
      nuxtApp.payload.state[key] = initialValue;
      return initialValue;
    }
    state.value = initialValue;
  }
  return state;
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Icon",
  __ssrInlineRender: true,
  props: {
    name: {
      type: String,
      required: true
    },
    size: {
      type: String,
      default: ""
    }
  },
  async setup(__props) {
    let __temp, __restore;
    const nuxtApp = useNuxtApp();
    const nuxtIcon = useAppConfig().nuxtIcon;
    const props = __props;
    const state = useState("icons", () => ({}));
    const isFetching = ref(false);
    const iconName = computed(() => ((nuxtIcon == null ? void 0 : nuxtIcon.aliases) || {})[props.name] || props.name);
    const icon = computed(() => {
      var _a;
      return (_a = state.value) == null ? void 0 : _a[iconName.value];
    });
    const component = computed(() => nuxtApp.vueApp.component(iconName.value));
    const sSize = computed(() => {
      const size = props.size || (nuxtIcon == null ? void 0 : nuxtIcon.size) || "1em";
      if (String(Number(size)) === size) {
        return `${size}px`;
      }
      return size;
    });
    async function loadIconComponent() {
      var _a;
      if (component.value) {
        return;
      }
      if (!((_a = state.value) == null ? void 0 : _a[iconName.value])) {
        isFetching.value = true;
        state.value[iconName.value] = await loadIcon(iconName.value).catch(() => void 0);
        isFetching.value = false;
      }
    }
    watch(() => iconName.value, loadIconComponent);
    !component.value && ([__temp, __restore] = withAsyncContext(() => loadIconComponent()), __temp = await __temp, __restore(), __temp);
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(isFetching)) {
        _push(`<span${ssrRenderAttrs(mergeProps({
          class: "icon",
          width: unref(sSize),
          height: unref(sSize)
        }, _attrs))} data-v-ca945699></span>`);
      } else if (unref(icon)) {
        _push(ssrRenderComponent(unref(Icon$1), mergeProps({
          icon: unref(icon),
          class: "icon",
          width: unref(sSize),
          height: unref(sSize)
        }, _attrs), null, _parent));
      } else if (unref(component)) {
        ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(component)), mergeProps({
          class: "icon",
          width: unref(sSize),
          height: unref(sSize)
        }, _attrs), null), _parent);
      } else {
        _push(`<span${ssrRenderAttrs(mergeProps({
          class: "icon",
          style: { fontSize: unref(sSize), lineHeight: unref(sSize), width: unref(sSize), height: unref(sSize) }
        }, _attrs))} data-v-ca945699>${ssrInterpolate(__props.name)}</span>`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/nuxt-icon/dist/runtime/Icon.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Icon = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ca945699"]]);

export { Icon as default };
//# sourceMappingURL=Icon-bw0CKBlA.mjs.map
