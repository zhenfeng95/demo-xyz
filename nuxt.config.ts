export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      title: 'Zhen · 让每一步，都通向更好的生活',
      meta: [
        { name: 'description', content: '探索 Zhenvia 与 Zheninvest：关于数字创造、实用工具与投资成长的两个空间。' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ]
    }
  }
})
