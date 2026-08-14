import {
  OCR_PROVIDER_DEFINITIONS,
  TRANSLATION_PROVIDER_DEFINITION,
  TRANSLATION_PROVIDER_DEFINITIONS,
} from "../../provider-config.js";

class DesktopSetupDialog extends HTMLElement {
  connectedCallback() {
    if (this.dataset.hydrated === "1") {
      return;
    }
    this.dataset.hydrated = "1";
    const providerOptions = OCR_PROVIDER_DEFINITIONS.map((provider) => `
      <option value="${provider.id}">${provider.label}</option>
    `).join("");
    const translationProviderOptions = TRANSLATION_PROVIDER_DEFINITIONS.map((provider) => `
      <option value="${provider.id}">${provider.label}</option>
    `).join("");
    const providerPanels = OCR_PROVIDER_DEFINITIONS.map((provider, index) => `
      <label data-setup-provider-panel="${provider.id}" ${index === 0 ? "" : "hidden"}>
        <span>${provider.tokenLabel}</span>
        <input
          id="setup-${provider.id}-token"
          type="text"
          autocomplete="off"
          placeholder="${provider.tokenPlaceholder}"
        />
      </label>
    `).join("");
    this.innerHTML = `
      <dialog id="desktop-setup-dialog" class="desktop-dialog">
        <form method="dialog" class="desktop-shell">
          <div class="desktop-head">
            <h2>首次配置</h2>
            <button id="desktop-setup-close-btn" type="submit" class="dialog-close-btn" aria-label="关闭">×</button>
          </div>
          <div class="desktop-body">
            <p class="muted">首次使用前，请先选择 OCR 与翻译 Provider，并填写对应凭证。</p>
            <div class="grid two">
              <label>
                <span>OCR Provider</span>
                <select id="setup-ocr-provider">
                  ${providerOptions}
                </select>
              </label>
              <label>
                <span>Translation Provider</span>
                <select id="setup-translation-provider">
                  ${translationProviderOptions}
                </select>
              </label>
              <label>
                <span>API Key</span>
                <input id="setup-model-api-key" type="text" autocomplete="off" placeholder="${TRANSLATION_PROVIDER_DEFINITION.keyPlaceholder}" />
              </label>
              <label>
                <span>Base URL</span>
                <input id="setup-model-base-url" type="url" autocomplete="off" placeholder="${TRANSLATION_PROVIDER_DEFINITION.baseUrlPlaceholder}" />
              </label>
              <label>
                <span>Model</span>
                <input id="setup-model-name" type="text" autocomplete="off" placeholder="${TRANSLATION_PROVIDER_DEFINITION.modelPlaceholder}" />
              </label>
              ${providerPanels}
            </div>
            <div id="desktop-setup-error" class="upload-status hidden"></div>
            <div class="actions">
              <button id="desktop-setup-save-btn" type="button">保存并启动</button>
            </div>
          </div>
        </form>
      </dialog>
    `;
  }
}

if (!customElements.get("desktop-setup-dialog")) {
  customElements.define("desktop-setup-dialog", DesktopSetupDialog);
}
