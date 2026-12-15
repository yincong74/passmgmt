import { getVersion } from "@tauri-apps/api/app";

let cached: string | null = null;

/** 版本号字符串（运行时读 tauri.conf.json，桌面/Android 单一事实源）。 */
export async function appVersion(): Promise<string> {
  if (cached === null) {
    cached = await getVersion()
      .then((v) => `v${v}`)
      .catch(() => ""); // 权限缺失等异常时留空，不影响主流程
  }
  return cached;
}

/** 填充所有 .app-version 占位元素（静态 HTML 与动态渲染后均可调用）。 */
export async function fillVersion(): Promise<void> {
  const v = await appVersion();
  document.querySelectorAll<HTMLElement>(".app-version").forEach((el) => {
    el.textContent = v;
  });
}
