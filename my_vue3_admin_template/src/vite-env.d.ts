/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** 接口基础地址，来自 .env.development / .env.production */
  readonly VITE_BASE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
