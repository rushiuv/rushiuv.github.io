{
  "title": "第 3 讲｜采样、调制与频谱搬移",
  "description": "500 Hz 的振动，经 900 Hz 采样为什么只剩 400 Hz？",
  "date": "2026-12-22",
  "layout": "signal-lesson",
  "question_bank": true,
  "lesson": 3,
  "weight": 3
}

## 采样器究竟看到了什么

设电机外壳每秒振动 500 次。记录仪每秒只读 900 个数。你把数据交给同事，他在频谱上找到的最高峰却在 400 Hz。先别急着检查转速计。试着给他两台不同频率的信号源，只要把采样时刻选得合适，两份数据可以逐个数字都相同。

频率有三种常用写法。f 以 Hz 计，每秒完成多少圈。模拟角频率 Ω 以弧度每秒计，一圈是 2π 弧度。数字角频率 ω 记录相邻样本之间走过的角度。采样间隔为 T 秒时，三者这样换算。

\[
\Omega=2\pi f,\qquad \omega=\Omega T=2\pi\frac{f}{f_s}
\]

把连续余弦中的时间换成 nT，就能看清信息丢在哪里。对于整数 n，给每一步多加一整圈，走 n 步就多转 n 圈，观察到的坐标完全相同。

\[
e^{j(\omega+2\pi k)n}=e^{j\omega n},\qquad k\in\mathbb Z
\]

## 为什么 500 会折到 400

在 900 Hz 的时钟下，原信号每拍前进 5/9 圈。把整圈减去，落点也可以看作倒退 4/9 圈。若同时记录正交的两路信号，还能看出这个等效旋转方向。只记余弦时，正转和反转的横坐标相同，所以看到的是 400 Hz。

\[
\cos(10\pi n/9)=\cos(8\pi n/9)
\]

把下面的采样率调到 900 Hz，先看两条曲线在采样点之间差多少，再只盯着采样点看。调到 1200 Hz 后，在只考虑低于 600 Hz 的输入这一条件下，500 Hz 就有了唯一的解释。

<div class="signal-lab" data-lab="2">
<label>采样率 Hz <output>900</output><input type="range" min="600" max="1600" value="900" step="25"></label>
<canvas width="1200" height="490" role="img" aria-label="让两条曲线穿过同一组点"></canvas>
<p aria-live="polite"></p>
</div>

恰好取 1000 Hz 会怎样？每拍正好跨过半圈。零初相的正弦每次都采在过零点，整份记录全是零。初相若变成四分之一圈，却会得到正负交替的峰值。临界点的结果依赖相位，设计时还要给模拟滤波器从通带降到阻带留出余量。

## 频谱为什么会出现一排副本

可以把采样想成每隔 T 秒开一次极窄的门。理想模型用周期冲激列表示这些门。周期信号能拆成一系列整数倍频率的复指数，原信号与每个指数相乘，就各自产生一份平移后的频谱。

\[
X_s(j\Omega)=\frac1T\sum_k X\big(j(\Omega-k\Omega_s)\big)
\]

一份副本的中心在零，另一份在采样角频率。若信号占据正负 B Hz，前者的右边界为 B，后者的左边界为采样率减 B。要让这两个边界之间留有空隙，采样率就要大于 2B。这个推导针对从直流开始的低通信号。

现在假设机械振动里同时有 400 和 500 Hz。采样后两者在同一个频率相加，甚至可能因相位相反而抵消。采样之后再设一个 400 Hz 陷波器，会把两份一起去掉。抗混叠滤波要放在第一次产生重叠的采样动作之前。

## 怎样主动把一段频率搬到零附近

若关心 90 到 110 Hz 的窄带，乘以负向旋转的 100 Hz 复指数，90 Hz 变为 −10 Hz，110 Hz 变为 10 Hz。此后只要保留零附近的频带即可。使用实余弦作本振，情况多了一步，因为它由两个方向相反、幅度各半的旋转组成。

\[
Y(\Omega)=\tfrac12 X(\Omega-\Omega_c)+\tfrac12 X(\Omega+\Omega_c)
\]

<figure class="signal-figure"><a href="/images/signal819/diagrams/modulation.svg"><img loading="lazy" alt="调制与频谱搬移" src="/images/signal819/diagrams/modulation.svg"></a><figcaption>调制与频谱搬移 · 时域乘载频等于频域左右搬移；同步/非同步解调的差别在相位依赖。</figcaption></figure>

拿单个 105 Hz 的余弦验证。与 100 Hz 余弦相乘后，一项是 5 Hz，另一项是 205 Hz，两项振幅各为原来的一半。低通留下 5 Hz。把输入换成 95 Hz，低通后也会得到 5 Hz。若测量还要区分偏高还是偏低，就要保留正交分量，或者在搬移前先把两个频带分开。

## 同频解调为什么会怕相位差

输入是幅度为 2 的余弦，本地参考与它同频，却相差一个角度 φ。两路相乘会产生一项直流和一项二倍频。若低通只放过直流，读数就随相位差改变。

\[
I=\cos\varphi,\qquad Q=\sin\varphi
\]

规定输入为 2cos(ωt+φ)，两路参考分别为 cos(ωt) 和 −sin(ωt)。第一路在 90 度时完全读不到信号，第二路正好达到 1。把两路平方相加再开方，就恢复了归一化幅度 1。若要还原原来的振幅，还需乘 2。

<figure class="signal-figure"><img src="/images/signal819/bridges/3.svg" alt="同频解调为什么会怕相位差，相位差（度）与同相支路 I" width="560" height="246"><figcaption>两路参考必须正交，增益也要一致。把 Q 路增益调成 0.9，合成结果便随相位在 0.9 与 1 之间变化。</figcaption></figure>

## 自编练习

- [先带限再采样能保住哪一段](/wiki/basics/signal-processing/practice-03/)
- [延时与衰减从哪一刻开始](/wiki/basics/signal-processing/practice-04/)
- [两个有周期的波形相加后还有周期吗](/wiki/basics/signal-processing/practice-09/)
- [正弦时钟与输入相乘，时移误差多大](/wiki/basics/signal-processing/practice-13/)
- [调制后上下边带怎样分配幅度](/wiki/basics/signal-processing/practice-15/)
- [把时域导数移到频域后，零频发生什么](/wiki/basics/signal-processing/practice-20/)
- [矩形谱的高度怎样决定中心样值](/wiki/basics/signal-processing/practice-25/)

[按主题浏览所有自编练习](../practice/) · [843 大纲与阅读路线](../reading/)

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
- [2023 · 八　怎样补上 0.4 个采样周期](/wiki/basics/signal-processing/2023-08/)
- [2018 · 一·6　余弦调制与双边指数谱](/wiki/basics/signal-processing/2018-01-06/)
- [2018 · 一·14　抗混叠与重建的测量点](/wiki/basics/signal-processing/2018-01-14/)
- [2020 · 六·1　数字频率的主值区间](/wiki/basics/signal-processing/2020-06-01/)
- [2020 · 六·2　模拟与数字角频率换算](/wiki/basics/signal-processing/2020-06-02/)
- [2022 · 六·2　卷积、平方与混叠](/wiki/basics/signal-processing/2022-06-02/)
- [2023 · 七·3　车轮倒转与时间采样](/wiki/basics/signal-processing/2023-07-03/)
