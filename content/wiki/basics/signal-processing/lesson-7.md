{
  "title": "第 7 讲｜IIR 与双线性变换",
  "description": "模拟滤波器的截止频率为什么要预畸变？",
  "date": "2026-12-22",
  "layout": "signal-lesson",
  "question_bank": true,
  "lesson": 7,
  "weight": 7
}

## 从积分器走到单位圆

用梯形面积近似一段积分，\(y[n]-y[n-1]=T(x[n]+x[n-1])/2\)。将积分器 1/s 与这个差分式对应，就得到 \(s=(2/T)(1-z^{-1})/(1+z^{-1})\)。

令 \(z=e^{j\omega}\)，可得 \(\Omega=(2/T)\tan(\omega/2)\)。整条虚轴挤进一个主值区间，越靠近 π 压缩越强。

<figure class="signal-figure"><a href="/images/signal819/diagrams/bilinear-map.svg"><img loading="lazy" alt="双线性变换与预畸变" src="/images/signal819/diagrams/bilinear-map.svg"></a><figcaption>双线性变换与预畸变 · 模拟频率与数字频率是 tan 关系，指标必须先预畸变再设计原型。</figcaption></figure>

## 选一个数字截止点

以 T=1 为例，目标 π/2 对应模拟 2，而直接照搬 π/2 会得到 \(2\arctan(\pi/4)\)，比原目标低。试着把目标拖近 π，观察两者差距。

取一阶低通 \(H_c=\Omega_c/(s+\Omega_c)\)。设 \(a=\tan(\omega_c/2)\)，代入得 \(H=a(1+z^{-1})/[(1+a)+(a-1)z^{-1}]\)。

<div class="signal-lab" data-lab="6">
<label>目标截止频率 ×π <output>0.5</output><input type="range" min="0.05" max="0.95" value="0.5" step="0.05"></label>
<canvas width="1200" height="490" role="img" aria-label="选一个数字截止点"></canvas>
<p aria-live="polite"></p>
</div>

## 用三个点验算

直流增益应为 1，π 处应为 0，目标截止处模方应为 1/2。极点 \((1-a)/(1+a)\) 落在单位圆内。

若改用冲激响应不变法，时间样本好解释，但频率副本会相加。对高频增益不衰减的高通，不能忽略这部分混叠。

## 配套例题

- [2014 · 八　同一截止点为什么无解](/wiki/basics/signal-processing/2014-08/)
- [2016 · 七　把模拟谐振峰移到 π/2](/wiki/basics/signal-processing/2016-07/)
- [2017 · 八　同一高通指标的两条设计路线](/wiki/basics/signal-processing/2017-08/)
- [2018 · 七　模拟陷波与数字陷波如何对齐](/wiki/basics/signal-processing/2018-07/)
- [2019 · 十　冲激响应不变法的截止误差](/wiki/basics/signal-processing/2019-10/)
- [2021 · 十　把一阶模拟高通的半功率点放到 π/3](/wiki/basics/signal-processing/2021-10/)
- [2023 · 十　滑动求和与 Kaiser 低通的设计自由度](/wiki/basics/signal-processing/2023-10/)
