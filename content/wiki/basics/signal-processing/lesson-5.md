{
  "title": "第 5 讲｜FFT 蝶形与实序列打包",
  "description": "八点变换怎样复用两次四点计算？",
  "date": "2026-12-22",
  "layout": "signal-lesson",
  "question_bank": true,
  "lesson": 5,
  "weight": 5
}

## 从求和式拆偶数与奇数

令 \(W_N=e^{-j2\pi/N}\)。把求和的 n 分成 2m 和 2m+1。由于 \(W_N^{2mk}=W_{N/2}^{mk}\)，两路各做半长变换就够了。

偶路记 E，奇路记 O。前半 \(X[k]=E[k]+W_N^kO[k]\)，后半 \(X[k+N/2]=E[k]-W_N^kO[k]\)。第二个输出复用同一次复乘。

<figure class="signal-figure"><a href="/images/signal819/diagrams/fft-butterfly.svg"><img loading="lazy" alt="基 2 FFT 蝶形" src="/images/signal819/diagrams/fft-butterfly.svg"></a><figcaption>基 2 FFT 蝶形 · 一次分解把 N 点 DFT 化为两个 N/2 点 DFT 加旋转因子蝶形，复杂度 N log N。</figcaption></figure>

## 把旋转因子画成向量

设八点输入只有 x[0] 和 x[1] 为 1，两个四点变换每格都为 1。对 k=2，旋转因子为 −j，因此 X[2]=1−j，而 X[6]=1+j。

把 k 改到 0，两个向量同向。和为 2，差为 0。图中的两支向量从同一个实部为 1 的点出发，方向相反。

<div class="signal-lab" data-lab="4">
<label>蝶形编号 k <output>2</output><input type="range" min="0" max="3" value="2" step="1"></label>
<canvas width="1200" height="490" role="img" aria-label="把旋转因子画成向量"></canvas>
<p aria-live="polite"></p>
</div>

## 一次半长变换处理实输入

把偶样本放实部，奇样本放虚部。令 \(C=E+jO\)，用两路的实值条件得 \(C^*[-k]=E[k]-jO[k]\)。相加除二恢复 E，相减除 2j 恢复 O。

递归时先问奇偶，再问下一位，相当于从最低位开始读地址。八点输入的典型倒位序为 0、4、2、6、1、5、3、7。输出顺序还要看具体实现。

## 配套例题

- [2014 · 七　四点卷积与实序列 FFT 打包](/wiki/basics/signal-processing/2014-07/)
- [2015 · 八　复数打包怎样还原两路实序列](/wiki/basics/signal-processing/2015-08/)
- [2016 · 八　逆变换蝶形与双 DSP 加速比](/wiki/basics/signal-processing/2016-08/)
- [2017 · 七　偶数频点、时域折叠与倒位序](/wiki/basics/signal-processing/2017-07/)
- [2018 · 八　十六点倒位序中前一个样本是谁](/wiki/basics/signal-processing/2018-08/)
- [2019 · 八　五个频点能否确定八点序列](/wiki/basics/signal-processing/2019-08/)
- [2019 · 九　哪些蝶形级会出现 W₃₂⁶](/wiki/basics/signal-processing/2019-09/)
- [2020 · 八　共轭偶分量与频谱实部](/wiki/basics/signal-processing/2020-08/)
- [2020 · 九　两类蝶形与同址运算](/wiki/basics/signal-processing/2020-09/)
- [2021 · 六　五个选择题串起变采样与抽取](/wiki/basics/signal-processing/2021-06/)
- [2022 · 九　一次正变换同时求 DFT 和 IDFT](/wiki/basics/signal-processing/2022-09/)
- [2023 · 七　自相关、车轮倒转和六点移位](/wiki/basics/signal-processing/2023-07/)
- [2023 · 九　奇实偶虚的 FFT 打包](/wiki/basics/signal-processing/2023-09/)
