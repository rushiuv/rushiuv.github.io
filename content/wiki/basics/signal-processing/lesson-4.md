{
  "title": "第 4 讲｜从 DTFT 到 DFT",
  "description": "补零之后峰更漂亮，为什么还分不开两条谱线？",
  "date": "2026-12-22",
  "layout": "signal-lesson",
  "question_bank": true,
  "lesson": 4,
  "weight": 4
}

## 先有整条频谱，再取格点

有限记录的 DTFT 为 \(X(e^{j\omega})=\sum_{n=0}^{L-1}x[n]e^{-jn\omega}\)。它是一条连续的周期曲线。取 \(\omega_k=2\pi k/N\) 就得到 N 点 DFT，N 大于 L 时相当于末尾补零。

每一个频点都在做一次相干相加。频率对齐时，旋转抵消，向量同向累积。偏离时，向量排成弧，和变短。

<figure class="signal-figure"><a href="/images/signal819/diagrams/dft-sampling.svg"><img loading="lazy" alt="DTFT 与 DFT 的采样关系" src="/images/signal819/diagrams/dft-sampling.svg"></a><figcaption>DTFT 与 DFT 的采样关系 · DFT 是 DTFT 在一个周期内的 N 点采样，频域采样对应时域周期延拓。</figcaption></figure>

## 固定十六个样本，只改变 N

取 \(x[n]=e^{j2\pi\cdot 0.23n}\)，只观察 16 拍。N=16 时最接近的格点是 0.25。N=100 时 0.23 恰好落在格上。图中连续包络没有变，两边首零仍相隔 2/16。

频率栅格间隔为 \(f_s/N\)，矩形窗主瓣零点间宽为 \(2f_s/L\)。想缩窄后者，要延长有效观察时间。换成 Hann 窗会压低远处旁瓣，同时加宽主瓣。

<div class="signal-lab" data-lab="3">
<label>DFT 点数 N <output>32</output><input type="range" min="16" max="128" value="32" step="4"></label>
<canvas width="1200" height="490" role="img" aria-label="固定十六个样本，只改变 N"></canvas>
<p aria-live="polite"></p>
</div>

## DFT 中的下标会绕回去

将两个 DFT 相乘再逆变换，得到按 N 周期折叠的线性卷积。若两个长度分别为 100 和 40，完整结果占 139 拍。N=128 时末尾 11 拍叠到了起点。

检查实序列的频谱还可以用 \(X[N-k]=X^*[k]\)。直流和偶数点数下的奈奎斯特格必须为实数。

## 配套例题

- [2014 · 七　四点卷积与实序列 FFT 打包](/wiki/basics/signal-processing/2014-07/)
- [2015 · 六　每周期五个样本，七条谱线怎样折叠](/wiki/basics/signal-processing/2015-06/)
- [2016 · 六　八个频率样本重建怎样的 FIR](/wiki/basics/signal-processing/2016-06/)
- [2017 · 七　偶数频点、时域折叠与倒位序](/wiki/basics/signal-processing/2017-07/)
- [2018 · 一　二十个判断与短算题逐项拆解](/wiki/basics/signal-processing/2018-01/)
- [2018 · 二　两个 sinc 相乘得到梯形谱](/wiki/basics/signal-processing/2018-02/)
- [2019 · 六　自相关、全通补偿与 FFT 记录长度](/wiki/basics/signal-processing/2019-06/)
- [2020 · 六　数字频率折回、循环移位与高通选择](/wiki/basics/signal-processing/2020-06/)
- [2020 · 七　把窄带谱放大五倍再做 DFT](/wiki/basics/signal-processing/2020-07/)
- [2020 · 八　共轭偶分量与频谱实部](/wiki/basics/signal-processing/2020-08/)
- [2022 · 六　相位失真、混叠与重叠保留法](/wiki/basics/signal-processing/2022-06/)
- [2023 · 四　用两路抽取的相位找回十二个频点](/wiki/basics/signal-processing/2023-04/)
