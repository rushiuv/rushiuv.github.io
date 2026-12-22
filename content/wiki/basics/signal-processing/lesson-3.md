{
  "title": "第 3 讲｜采样、调制与频谱搬移",
  "description": "500 Hz 的振动，经 900 Hz 采样为什么只剩 400 Hz？",
  "date": "2026-12-22",
  "layout": "signal-lesson",
  "question_bank": true,
  "lesson": 3,
  "weight": 3
}

## 先给两个频率轴标单位

模拟频率 f 的单位是每秒几圈。数字角频率 \(\omega=2\pi f/f_s\) 表示每个样本转过多少弧度。样本之间多转整圈，采样值不会变化。

将连续信号乘周期冲激列，频域得到 \(X_s(j\Omega)=\sum_k X(j(\Omega-k\Omega_s))/T\)。采样率决定副本间隔，带宽决定副本会不会重叠。

<figure class="signal-figure"><a href="/images/signal819/diagrams/modulation.svg"><img loading="lazy" alt="调制与频谱搬移" src="/images/signal819/diagrams/modulation.svg"></a><figcaption>调制与频谱搬移 · 时域乘载频等于频域左右搬移；同步/非同步解调的差别在相位依赖。</figcaption></figure>

## 让两条曲线穿过同一组点

固定原信号 500 Hz。采样率调到 900 Hz 时，每拍前进 5/9 圈，等于倒退 4/9 圈。余弦又是偶函数，重建看到 400 Hz。

把采样率提高到 1200 Hz，两条曲线重合。恰好 1000 Hz 时，如将余弦改为零初相正弦，所有样本都是零。实际设计需要给抗混叠滤波器留出过渡带。

<div class="signal-lab" data-lab="2">
<label>采样率 Hz <output>900</output><input type="range" min="600" max="1600" value="900" step="25"></label>
<canvas width="1200" height="490" role="img" aria-label="让两条曲线穿过同一组点"></canvas>
<p aria-live="polite"></p>
</div>

## 主动搬移与意外折叠

乘 \(\cos\Omega_ct\) 等于乘两个旋向相反的指数再各除以二。结果是 \([X(\Omega-\Omega_c)+X(\Omega+\Omega_c)]/2\)。画图先平移支撑区间，再叠加高度。

想提取 90 到 110 Hz 一段，可先乘 100 Hz 的复指数下变频，再低通保留 ±10 Hz。若两个原频率在采样时已经折成同一格，事后低通无法区分它们。

## 配套例题

- [2014 · 四　平顶采样的孔径效应](/wiki/basics/signal-processing/2014-04/)
- [2014 · 六　只取基带与只取直流各需多快采样](/wiki/basics/signal-processing/2014-06/)
- [2015 · 四　三角频响截掉一半后如何重建](/wiki/basics/signal-processing/2015-04/)
- [2015 · 六　每周期五个样本，七条谱线怎样折叠](/wiki/basics/signal-processing/2015-06/)
- [2016 · 二　先限带再乘载波，哪些谱线能通过](/wiki/basics/signal-processing/2016-02/)
- [2017 · 一　两次混频后为何留下一个 V 形谱](/wiki/basics/signal-processing/2017-01/)
- [2017 · 六　500 Hz 采样后为什么变成 400 Hz](/wiki/basics/signal-processing/2017-06/)
- [2018 · 三　采样副本相减后只剩哪些谱线](/wiki/basics/signal-processing/2018-03/)
- [2018 · 七　模拟陷波与数字陷波如何对齐](/wiki/basics/signal-processing/2018-07/)
- [2019 · 一　缩放相关核如何移动通带](/wiki/basics/signal-processing/2019-01/)
- [2019 · 五　从幅相图读出低通微分器](/wiki/basics/signal-processing/2019-05/)
- [2019 · 十　冲激响应不变法的截止误差](/wiki/basics/signal-processing/2019-10/)
- [2020 · 四　一拍差分再积分为什么变成阶梯](/wiki/basics/signal-processing/2020-04/)
- [2020 · 五　正交解调为何不怕固定相位偏差](/wiki/basics/signal-processing/2020-05/)
- [2021 · 二　并联相减怎样滤掉周期信号的直流](/wiki/basics/signal-processing/2021-02/)
- [2021 · 五　采样镜像怎样通过微分与希尔伯特级联](/wiki/basics/signal-processing/2021-05/)
- [2023 · 五　两级混频怎样把梯形谱切成基带](/wiki/basics/signal-processing/2023-05/)
- [2023 · 七　自相关、车轮倒转和六点移位](/wiki/basics/signal-processing/2023-07/)
- [2023 · 八　怎样补上 0.4 个采样周期](/wiki/basics/signal-processing/2023-08/)
