{
  "title": "第 2 讲｜极点、零点与稳定性",
  "description": "相同的分式，为什么既可能稳定，也可能发散？",
  "date": "2026-12-22",
  "layout": "signal-lesson",
  "question_bank": true,
  "lesson": 2,
  "weight": 2
}

## 从一条反馈线开始

设 \(y[n]=x[n]+py[n-1]\)，初始静止。输入一拍脉冲，得到 1、p、p²……因此 \(H(z)=\sum_{n\ge 0}(p/z)^n=z/(z-p)\)。写最后一个等号时同时使用了 \(\vert z\vert >\vert p\vert \)。

分子为零的位置叫零点，分母为零且未被约去的位置叫极点。对因果响应，正 p 留下同号尾巴，负 p 使相邻样本交替。

<figure class="signal-figure"><a href="/images/signal819/diagrams/roc-zplane.svg"><img loading="lazy" alt="ROC、因果性与稳定性" src="/images/signal819/diagrams/roc-zplane.svg"></a><figcaption>ROC、因果性与稳定性 · 因果看 ROC 是否向外延伸，稳定看单位圆是否落在 ROC 内。</figcaption></figure>

## 把极点拖过单位圆

取 p=0.8，十拍以后还剩约 0.107。改成 −0.8，包络相同，奇数拍变号。改成 1.05，单个脉冲会越拖越大。

若 p=2，在内域展开同一分式，得到 \(-2^nu[-n-1]\)。这条反因果序列的绝对和为 1。必须知道时间方向，才能从极点判断稳定性。

<div class="signal-lab" data-lab="1">
<label>反馈系数 p <output>0.8</output><input type="range" min="-1.1" max="1.1" value="0.8" step="0.05"></label>
<canvas width="1200" height="490" role="img" aria-label="把极点拖过单位圆"></canvas>
<p aria-live="polite"></p>
</div>

## 在圆上读频响

绝对可和保证任意有界输入产生有界输出。对应到变换域，单位圆要落在收敛域内。令 \(z=e^{j\omega}\)，则 \(\vert H\vert =1/\vert e^{j\omega}-p\vert \)。圆上离极点近的频率被放大。

连续系统改看 \(e^{st}\)。实部决定包络，虚部决定振荡。采样后 \(z=e^{sT}\)，左半平面正好压到圆内。若做了零极点约分，还需单独检查内部状态是否增长。

## 配套例题

- [2014 · 一　两条反馈支路怎样合成一个系统](/wiki/basics/signal-processing/2014-01/)
- [2014 · 二　左边输入为何得到因果系统](/wiki/basics/signal-processing/2014-02/)
- [2014 · 三　从延时反馈拆出初值响应](/wiki/basics/signal-processing/2014-03/)
- [2014 · 五　非最小相位信道能否完全补偿](/wiki/basics/signal-processing/2014-05/)
- [2015 · 一　输入撞上极点，为什么多出一个 n](/wiki/basics/signal-processing/2015-01/)
- [2015 · 二　同一个有理式的三种冲激响应](/wiki/basics/signal-processing/2015-02/)
- [2015 · 三　从可积性找右半平面零点](/wiki/basics/signal-processing/2015-03/)
- [2016 · 一　并联负载怎样改变二阶低通峰值](/wiki/basics/signal-processing/2016-01/)
- [2016 · 三　含直通项的二阶全通网络](/wiki/basics/signal-processing/2016-03/)
- [2016 · 四　二重零点与共振激励](/wiki/basics/signal-processing/2016-04/)
- [2016 · 五　Ⅳ 类 FIR 除去一个负一零点](/wiki/basics/signal-processing/2016-05/)
- [2016 · 七　把模拟谐振峰移到 π/2](/wiki/basics/signal-processing/2016-07/)
- [2017 · 二　全通逆系统为什么有两个输入](/wiki/basics/signal-processing/2017-02/)
- [2017 · 三　半波整流经过带限微分器](/wiki/basics/signal-processing/2017-03/)
- [2017 · 四　八拍回声的两种逆滤波器](/wiki/basics/signal-processing/2017-04/)
- [2017 · 五　怎样同时判断因果、稳定和无限长](/wiki/basics/signal-processing/2017-05/)
- [2018 · 四　从直流增益与初值还原微分方程](/wiki/basics/signal-processing/2018-04/)
- [2018 · 五　输出抽头带来的一拍延时](/wiki/basics/signal-processing/2018-05/)
- [2018 · 六　由一个虚零点确定六抽头滤波器](/wiki/basics/signal-processing/2018-06/)
- [2019 · 二　指数包络中多出的 n 如何产生](/wiki/basics/signal-processing/2019-02/)
- [2019 · 三　用交替稳态锁定未知系数](/wiki/basics/signal-processing/2019-03/)
- [2019 · 四　反馈积分器和被冲激抽取的指数](/wiki/basics/signal-processing/2019-04/)
- [2019 · 六　自相关、全通补偿与 FFT 记录长度](/wiki/basics/signal-processing/2019-06/)
- [2020 · 一　五个变换短题中的边界条件](/wiki/basics/signal-processing/2020-01/)
- [2020 · 二　衰减振荡经过半波限幅](/wiki/basics/signal-processing/2020-02/)
- [2020 · 三　终值怎样决定单位圆极点的留数](/wiki/basics/signal-processing/2020-03/)
- [2020 · 十　三抽头 FIR 的同幅异相实现](/wiki/basics/signal-processing/2020-10/)
- [2021 · 一　从斜坡卷积反推信号](/wiki/basics/signal-processing/2021-01/)
- [2021 · 四　共用一条延时的前馈与反馈](/wiki/basics/signal-processing/2021-04/)
- [2022 · 四　RC 周期充放电与原式的连续性检查](/wiki/basics/signal-processing/2022-04/)
- [2022 · 五　绝对可和条件选出双边序列](/wiki/basics/signal-processing/2022-05/)
- [2023 · 一　冲激导数、时间平移和延迟起点](/wiki/basics/signal-processing/2023-01/)
- [2023 · 二　稳定系统何时没有输出终值](/wiki/basics/signal-processing/2023-02/)
- [2023 · 三　交替指数段的极点列](/wiki/basics/signal-processing/2023-03/)
