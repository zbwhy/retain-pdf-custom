export const DEFAULT_OCR_PROVIDER = "paddle";
export const DEFAULT_TRANSLATION_PROVIDER = "deepseek";

export const OCR_PROVIDER_DEFINITIONS = [
  {
    id: "paddle",
    label: "PaddleOCR",
    description: "用于 PaddleOCR 在线 OCR 解析。",
    tokenField: "paddle_token",
    runtimeConfigKey: "paddleToken",
    tokenLabel: "Paddle Access Token",
    tokenPlaceholder: "填写 Paddle Access Token",
    validationButtonLabel: "检测 Paddle",
    validationIdleMessage: "可检测 Paddle Access Token 是否可用。",
    validationMissingMessage: "请先填写 Paddle Access Token。",
    validationUnavailableMessage: "",
    docsUrl: "https://aistudio.baidu.com/account/accessToken",
    docsLabel: "获取 Token",
    supportsValidation: true,
  },
  {
    id: "mineru",
    label: "MinerU",
    description: "用于 OCR 解析和版面识别。",
    tokenField: "mineru_token",
    runtimeConfigKey: "mineruToken",
    tokenLabel: "MinerU Token",
    tokenPlaceholder: "填写 MinerU Token",
    validationButtonLabel: "检测 MinerU",
    validationIdleMessage: "保存前会自动检测 MinerU Token。",
    validationMissingMessage: "请先填写 MinerU Token。",
    validationUnavailableMessage: "",
    docsUrl: "https://mineru.net/apiManage/docs?openApplyModal=true",
    docsLabel: "获取 Token",
    supportsValidation: true,
  },
];

export const TRANSLATION_PROVIDER_DEFINITIONS = [
  {
    id: "deepseek",
    label: "DeepSeek",
    keyLabel: "DeepSeek Key",
    keyPlaceholder: "填写 DeepSeek API Key",
    baseUrlPlaceholder: "https://api.deepseek.com/v1",
    modelPlaceholder: "deepseek-v4-flash",
    defaultBaseUrl: "https://api.deepseek.com/v1",
    defaultModel: "deepseek-v4-flash",
    defaultWorkers: 100,
    description: "用于正文翻译和模型调用。保持现有 DeepSeek 默认行为。",
    docsUrl: "https://platform.deepseek.com/api_keys",
    docsLabel: "获取 Key",
    validationButtonLabel: "检测 DeepSeek",
    validationIdleMessage: "可检测 DeepSeek 接口是否连通。",
    validationMissingMessage: "请先填写 DeepSeek Key。",
    validationSuccessMessage: "DeepSeek 接口连接成功。",
    validationNetworkMessage: "DeepSeek 接口检测失败，请检查网络或浏览器跨域限制。",
    validationUnauthorizedMessage: "DeepSeek Key 无效或已过期。",
  },
  {
    id: "custom-openai",
    label: "Custom OpenAI-compatible API",
    keyLabel: "API Key",
    keyPlaceholder: "填写 Provider API Key",
    baseUrlPlaceholder: "https://example.com/v1",
    modelPlaceholder: "填写模型名称",
    defaultBaseUrl: "",
    defaultModel: "",
    defaultWorkers: 16,
    description: "使用 OpenAI-compatible 的 /chat/completions 接口。Base URL 填写到 /v1 即可。",
    docsUrl: "",
    docsLabel: "",
    validationButtonLabel: "检测接口",
    validationIdleMessage: "可检测 OpenAI-compatible /models 接口是否连通。",
    validationMissingMessage: "请先填写 Provider API Key。",
    validationSuccessMessage: "OpenAI-compatible 接口连接成功。",
    validationNetworkMessage: "接口检测失败，请检查 Base URL、网络或浏览器跨域限制。",
    validationUnauthorizedMessage: "Provider API Key 无效或已过期。",
  },
];

export const TRANSLATION_PROVIDER_DEFINITION = TRANSLATION_PROVIDER_DEFINITIONS[0];

export function normalizeTranslationProvider(value) {
  const provider = `${value || ""}`.trim().toLowerCase();
  return TRANSLATION_PROVIDER_DEFINITIONS.some((item) => item.id === provider)
    ? provider
    : DEFAULT_TRANSLATION_PROVIDER;
}

export function getTranslationProviderDefinition(provider) {
  return TRANSLATION_PROVIDER_DEFINITIONS.find((item) => item.id === normalizeTranslationProvider(provider))
    || TRANSLATION_PROVIDER_DEFINITION;
}

export function defaultTranslationProviderWorkers(provider) {
  const value = Number(getTranslationProviderDefinition(provider).defaultWorkers);
  return Number.isFinite(value) && value >= 1 ? Math.floor(value) : 4;
}

export function normalizeOcrProvider(value) {
  const provider = `${value || ""}`.trim().toLowerCase();
  return OCR_PROVIDER_DEFINITIONS.some((item) => item.id === provider) ? provider : DEFAULT_OCR_PROVIDER;
}

export function getOcrProviderDefinition(provider) {
  return OCR_PROVIDER_DEFINITIONS.find((item) => item.id === normalizeOcrProvider(provider)) || OCR_PROVIDER_DEFINITIONS[0];
}
