{
  "title": "第 1 讲｜卷积与系统响应",
  "description": "传感器只受了一次冲击，读数为什么还会拖几拍？",
  "date": "2026-12-22",
  "layout": "signal-lesson",
  "question_bank": true,
  "lesson": 1,
  "weight": 1
}

## 把一次敲击拆成一串样本

给系统送入一个单位脉冲，记录它后面的读数 h。若输入推迟两拍，输出也推迟两拍，这叫时不变。把冲击放大三倍，输出也放大三倍，多个冲击的响应还能相加，这才具备下文用到的线性条件。

任意序列都能写成 \(x[n]=\sum_kx[k]\delta[n-k]\)。把每个脉冲替换成它的响应，就得到 \(y[n]=\sum_k x[k]h[n-k]\)。固定 n 后，k 增大，n−k 就减小，这就是画卷积时翻转再平移的原因。

<figure class="signal-figure"><a href="/images/signal819/diagrams/lti-chain.svg"><img loading="lazy" alt="LTI 系统的两种描述" src="/images/signal819/diagrams/lti-chain.svg"></a><figcaption>LTI 系统的两种描述 · 时域用卷积、频域用乘积；系统的一切性质都写在 h 或 H 里。</figcaption></figure>

## 找出重叠的三项

取 x=[1,2,1]，h=[1,1,1]，下标都从零开始。算第 1 拍时，只有 1×1 和 2×1 两项。第 2 拍再加上最后一个 1，达到 4。全部读数为 [1,3,4,3,1]。

把滑块从 0 拖到 4，看每个位置的乘积。有限长线性卷积有 L+M−1 个位置，因为最后相遇的下标是 (L−1)+(M−1)。

<div class="signal-lab" data-lab="0">
<label>输出拍号 <output>2</output><input type="range" min="0" max="4" value="2" step="1"></label>
<canvas width="1200" height="490" role="img" aria-label="找出重叠的三项"></canvas>
<p aria-live="polite"></p>
</div>

## 初值从哪里来

上面的卷积默认初始静止。若电容已充电，关掉外部输入仍有输出。先用原初值、零输入算一次，再用零初值、原输入算一次，叠加才是全响应。

检验一个结果，可先把所有输出相加。有限序列满足 \(\sum y=(\sum x)(\sum h)\)，这里是 12。把三点求和改为三点平均，每个抽头除以 3，输出总和就回到 4。

## 配套例题

- [2014 · 一　两条反馈支路怎样合成一个系统](/wiki/basics/signal-processing/2014-01/)
- [2014 · 三　从延时反馈拆出初值响应](/wiki/basics/signal-processing/2014-03/)
- [2015 · 一　输入撞上极点，为什么多出一个 n](/wiki/basics/signal-processing/2015-01/)
- [2016 · 四　二重零点与共振激励](/wiki/basics/signal-processing/2016-04/)
- [2017 · 三　半波整流经过带限微分器](/wiki/basics/signal-processing/2017-03/)
- [2018 · 一　二十个判断与短算题逐项拆解](/wiki/basics/signal-processing/2018-01/)
- [2018 · 五　输出抽头带来的一拍延时](/wiki/basics/signal-processing/2018-05/)
- [2019 · 四　反馈积分器和被冲激抽取的指数](/wiki/basics/signal-processing/2019-04/)
- [2019 · 五　从幅相图读出低通微分器](/wiki/basics/signal-processing/2019-05/)
- [2020 · 一　五个变换短题中的边界条件](/wiki/basics/signal-processing/2020-01/)
- [2020 · 二　衰减振荡经过半波限幅](/wiki/basics/signal-processing/2020-02/)
- [2021 · 一　从斜坡卷积反推信号](/wiki/basics/signal-processing/2021-01/)
- [2021 · 二　并联相减怎样滤掉周期信号的直流](/wiki/basics/signal-processing/2021-02/)
- [2021 · 三　从一对移位阶跃识别积分窗口](/wiki/basics/signal-processing/2021-03/)
- [2021 · 五　采样镜像怎样通过微分与希尔伯特级联](/wiki/basics/signal-processing/2021-05/)
- [2022 · 四　RC 周期充放电与原式的连续性检查](/wiki/basics/signal-processing/2022-04/)
- [2023 · 一　冲激导数、时间平移和延迟起点](/wiki/basics/signal-processing/2023-01/)
- [2023 · 六　初值怎样参与差分方程反推](/wiki/basics/signal-processing/2023-06/)
