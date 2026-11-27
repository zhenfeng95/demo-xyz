<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <div>
    <header class="header wrap">
      <a class="brand" href="#top" aria-label="Zhen 首页"><span class="brand-mark">z<span>.</span></span><span>zhen<span class="brand-dot">.</span></span></a>
      <nav aria-label="主导航">
        <a href="#about">关于</a>
        <a href="#products">产品</a>
        <a href="#philosophy">我们的想法</a>
      </nav>
      <a class="header-link" href="#products">探索产品 <span>↗</span></a>
    </header>

    <main id="top">
      <section id="about" class="hero wrap">
        <div class="hero-copy">
          <div class="eyebrow"><span class="status-dot"></span> THINK CLEARLY. LIVE FREELY.</div>
          <h1>为热爱的生活，<br><em>创造更多可能</em><span class="title-dot">.</span></h1>
          <p class="hero-description">从数字世界的创造，到投资世界的探索。<br>我们把复杂的事情讲清楚，陪你走好每一步。</p>
          <div class="hero-actions"><a class="button button-dark" href="#products">探索我们的产品 <span>↗</span></a><a class="text-link" href="#philosophy">了解我们的想法 <span>↓</span></a></div>
          <div class="hero-note"><div class="note-line"></div><span>BUILT FOR THE CURIOUS<br><strong>为每一个持续探索的你</strong></span></div>
        </div>
        <div class="hero-art" aria-label="代表创造与成长的抽象图形">
          <div class="art-grid"></div><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
          <div class="art-core"><span>z</span><i>.</i></div>
          <div class="art-label art-label-top"><span class="tiny-dot"></span> A LITTLE MORE POSSIBLE</div>
          <div class="art-label art-label-bottom">CREATE <span>✳</span> GROW <span>✳</span> REPEAT</div>
          <div class="art-cross cross-one">✳</div><div class="art-cross cross-two">+</div>
        </div>
        <div class="scroll-cue"><span>SCROLL TO EXPLORE</span><span>↓</span></div>
      </section>

      <section id="products" class="products section-pad">
        <div class="wrap">
          <div class="section-heading"><div><div class="eyebrow"><span class="status-dot"></span> OUR PRODUCTS / 01</div><h2>两个空间，<br>一种向前的力量<span class="title-dot">.</span></h2></div><p>好奇是起点，行动是答案。<br>在不同的领域，找到属于自己的节奏。</p></div>
          <div class="product-grid">
            <article class="product-card via-card">
              <div class="card-top"><span class="card-number">01 / CREATE</span><span class="card-icon">↗</span></div>
              <div class="card-visual via-visual"><div class="browser-window"><div class="browser-bar"><span></span><span></span><span></span><div>zhenvia.com</div></div><div class="browser-content"><div class="browser-kicker">YOUR DIGITAL JOURNEY</div><div class="browser-title">Make ideas<br><i>happen.</i></div><div class="browser-line"></div><div class="browser-pills"><span>CREATE</span><span>EXPLORE</span></div></div><div class="browser-spark">✳</div></div><div class="visual-sticker">IDEAS<br>IN MOTION <span>↗</span></div></div>
              <div class="card-body"><div class="card-name"><div><span class="product-domain">ZHENVIA.COM</span><h3>真途 <span>Zhenvia</span></h3></div><span class="product-arrow">↗</span></div><p>让想法从这里出发。探索建站、AI 与实用工具，把灵感变成看得见的作品。</p><div class="tags"><span>独立建站</span><span>AI 探索</span><span>实用工具</span></div><a class="card-link" href="https://zhenvia.com" target="_blank" rel="noopener noreferrer">访问 Zhenvia <span>↗</span></a></div>
            </article>
            <article class="product-card invest-card">
              <div class="card-top"><span class="card-number">02 / GROW</span><span class="card-icon">↗</span></div>
              <div class="card-visual invest-visual"><div class="chart-panel"><div class="chart-head"><span>THE LONG VIEW</span><span>✳</span></div><div class="chart-label">A little better,<br><i>every day.</i></div><svg viewBox="0 0 350 100" role="img" aria-label="向上延伸的抽象曲线"><path d="M0 89 C35 88 38 60 73 69 S115 81 145 53 S182 66 218 40 S267 56 300 23 S327 19 350 7" fill="none" stroke="currentColor" stroke-width="3"/><path d="M0 89 C35 88 38 60 73 69 S115 81 145 53 S182 66 218 40 S267 56 300 23 S327 19 350 7 L350 100 L0 100Z" fill="currentColor" opacity=".08"/></svg><div class="chart-footer"><span>START SOMEWHERE</span><span>KEEP GOING ↗</span></div></div><div class="invest-sticker">LONG<br>TERM <span>↗</span></div></div>
              <div class="card-body"><div class="card-name"><div><span class="product-domain">ZHENINVEST.COM</span><h3>投资笔记 <span>Zheninvest</span></h3></div><span class="product-arrow">↗</span></div><p>让每一次选择更有依据。一起了解跨境投资、海外账户与投资路上的实用知识。</p><div class="tags"><span>跨境投资</span><span>海外账户</span><span>投资知识</span></div><a class="card-link" href="https://zheninvest.com" target="_blank" rel="noopener noreferrer">访问 Zheninvest <span>↗</span></a></div>
            </article>
          </div>
        </div>
      </section>

      <section id="philosophy" class="philosophy wrap section-pad"><div class="philosophy-symbol">✳</div><div><div class="eyebrow"><span class="status-dot"></span> THE IDEA BEHIND IT ALL</div><h2>把好奇心，变成<br><em>向前的日常。</em></h2></div><div class="philosophy-copy"><p>我们相信，成长不必是遥不可及的大事。一个新工具、一个新想法，一次更清晰的选择，都能让生活慢慢变得不同。</p><a class="text-link" href="#products">找到你的起点 <span>↗</span></a></div></section>
      <section class="closing"><div class="wrap closing-inner"><div><span>READY FOR WHAT'S NEXT?</span><h2>下一步，从这里开始<span>.</span></h2></div><a href="#products" class="button button-light">一起探索 <span>↗</span></a></div></section>
    </main>
    <footer class="footer wrap"><a class="brand" href="#top"><span class="brand-mark">z<span>.</span></span><span>zhen<span class="brand-dot">.</span></span></a><p>MAKE SPACE FOR WHAT MATTERS.</p><span>© {{ year }} ZHEN. MADE WITH CURIOSITY.</span></footer>
  </div>
</template>
