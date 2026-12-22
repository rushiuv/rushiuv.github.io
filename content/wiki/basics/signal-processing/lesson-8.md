{
  "title": "第 8 讲｜多采样率与分数延迟",
  "description": "系统已经晚了 5.6 拍，怎样把它对齐到第六拍？",
  "date": "2026-12-22",
  "layout": "signal-lesson",
  "question_bank": true,
  "lesson": 8,
  "weight": 8
}

## 先换一把时间尺

在每两个原样本之间插入 L−1 个零，数字频谱变成 \(X(e^{jL\omega})\)，副本也跟着出现。用截止 π/L、增益 L 的低通滤除镜像，才得到更密的样本。

每隔 M 拍保留一拍会把数字频率放大 M 倍。抽取前先把带宽限在 π/M 内，避免不同频带折到一起。两步合用时选两个截止中的较小值。

<figure class="signal-figure"><a href="/images/signal819/diagrams/multirate.svg"><img loading="lazy" alt="抽取、内插与有理倍变采样率" src="/images/signal819/diagrams/multirate.svg"></a><figcaption>抽取、内插与有理倍变采样率 · 抽取前限带抗混叠、内插后低通抗镜像；两级级联可合并为一个滤波器。</figcaption></figure>

## 把 0.4 拍拆成两个小格

若高速时钟为原来的五倍，每格是 T/5。补两个格就是 0.4T。再保留每第五个样本，输出时钟回到原速，时间原点已经平移。

把滑块调到 2，观察目标与实际标记重合。理想链路相位为 \(e^{-j5.6\omega}e^{-j0.4\omega}=e^{-j6\omega}\)。

<div class="signal-lab" data-lab="7">
<label>补偿的高速拍数 <output>2</output><input type="range" min="0" max="5" value="2" step="1"></label>
<canvas width="1200" height="490" role="img" aria-label="把 0.4 拍拆成两个小格"></canvas>
<p aria-live="polite"></p>
</div>

## 把理想链路落到实际滤波器

3 kHz 转 8 kHz，可以先升 8 到 24 kHz，再抽 3。中间低通截止取 π/8，保留的物理带宽至多 1.5 kHz。输出采样更快并不会让原信号多出细节。

使用有限长对称 FIR 时，还要数高速端的群延迟。每五个高速样本相当于原来的一拍，若忽略滤波器自身延迟，理论对齐的波形仍会错位。

## 配套例题

- [2019 · 九　哪些蝶形级会出现 W₃₂⁶](/wiki/basics/signal-processing/2019-09/)
- [2020 · 七　把窄带谱放大五倍再做 DFT](/wiki/basics/signal-processing/2020-07/)
- [2021 · 六　五个选择题串起变采样与抽取](/wiki/basics/signal-processing/2021-06/)
- [2022 · 六　相位失真、混叠与重叠保留法](/wiki/basics/signal-processing/2022-06/)
- [2022 · 七　相同的 X(2ω) 为什么产生不同序列](/wiki/basics/signal-processing/2022-07/)
- [2023 · 四　用两路抽取的相位找回十二个频点](/wiki/basics/signal-processing/2023-04/)
- [2023 · 八　怎样补上 0.4 个采样周期](/wiki/basics/signal-processing/2023-08/)
