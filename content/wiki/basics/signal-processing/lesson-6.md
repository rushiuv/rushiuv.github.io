{
  "title": "第 6 讲｜FIR、窗函数与群延迟",
  "description": "五点平均能滤掉哪些振动，又会把信号拖后多久？",
  "date": "2026-12-22",
  "layout": "signal-lesson",
  "question_bank": true,
  "lesson": 6,
  "weight": 6
}

## 同样是平均，为什么有的振动恰好消失

以 1000 Hz 读取位置传感器，轴暂时不动，读数上叠着一条 200 Hz 的干扰。每次取最近五个数做平均，干扰几乎消失。若它漂到 190 Hz，读数又开始起伏。要解释这十几赫兹的差别，先看五个数在一周期里分别落在哪里。

\[
y[n]=\frac1L\sum_{m=0}^{L-1}x[n-m]
\]

每个旧样本都从一条延迟支路取出，乘上权重再相加，这些支路叫抽头。单个输入在窗口中停留 L 拍便彻底离开，所以这类滤波器具有有限长冲激响应，简称 FIR。

200 Hz 的周期是 5 ms，相邻读数相隔 1 ms。五个向量正好把圆五等分，无论从哪个相位开始，相加都回到圆心。190 Hz 每拍只转 0.19 圈，五步合计 0.95 圈，首尾没能接上，便留下残量。

## 一条公式里同时读幅度和延迟

给每个抽头送入同一个复正弦。每晚一拍取到的值就多一份相位差，把公共的振荡提出去，剩下的是一串等比数列。

\[
H(e^{j\omega})=\frac1L\sum_{m=0}^{L-1} e^{-jm\omega}
\]

把首尾抽头的相位中点提到外面，成对的向量便关于实轴对称，虚部抵消。整理后，前面的指数负责整体转动，后面的实数决定长度和正负。

\[
H(e^{j\omega})=e^{-j\omega(L-1)/2}\frac{\sin(L\omega/2)}{L\sin(\omega/2)}
\]

在直流处，分子分母都趋向零。回到求和式，每项都是 1，除以 L 后恰好为 1。第一个真正的零点在每拍转 1/L 圈的位置。相位对数字角频率的负斜率称为群延迟，在非零响应的连续相位段上，以拍为单位计算如下。

\[
f_0=\frac{f_s}{L},\qquad \tau_g=\frac{L-1}{2}
\]

## 多加五个抽头，控制环要多等多久

把滑块从 5 调到 10。第一个零点从 200 Hz 移到 100 Hz，200 Hz 成了第二个零点。对应的群延迟从 2 ms 增加到 4.5 ms。如果控制环关心 20 Hz 的运动，多出的 2.5 ms 就相当于多落后 18 度。

<div class="signal-lab" data-lab="5">
<label>平均长度 L <output>5</output><input type="range" min="2" max="21" value="5" step="1"></label>
<canvas width="1200" height="490" role="img" aria-label="拖长平均窗口"></canvas>
<p aria-live="polite"></p>
</div>

这里的半拍并不要求处理器在两个时钟沿中间输出一次。十个样本的时间中心落在第 4 与第 5 个间隔之间，输出仍在整数拍更新。若把平滑后的位置和未平滑的电流直接对齐画图，会把这段时间差误看成机构滞后。

## 为什么窗函数两头要轻一些

理想低通要求截止范围内完全通过，范围外突然归零。把这段矩形频响逆变换，会得到一条围绕零点、两边无限延伸的序列。

\[
h_d[n]=\frac{\sin(\omega_c n)}{\pi n},\qquad h_d[0]=\frac{\omega_c}{\pi}
\]

实际电路只能保留有限个抽头。直接切下一段，相当于乘矩形窗，截断处的突变会在频域带来旁瓣。让两端平缓下降，可以减少远处的泄漏，但截止附近也变得更缓。同长时，Hann 窗的主瓣通常比 Blackman 窄，后者对远处干扰的抑制通常更强。

选窗时先把通带与阻带误差换到相同的线性幅度尺度。若允许通带偏差 0.02，阻带最多残留 0.003，就用后一个数估算约 50.46 dB 的衰减要求。再根据过渡带宽估算长度，最后检查实际频响是否满足两侧指标。

## 画电路前先检查两个端点

<figure class="signal-figure"><a href="/images/signal819/diagrams/fir-types.svg"><img loading="lazy" alt="四类广义线性相位 FIR" src="/images/signal819/diagrams/fir-types.svg"></a><figcaption>四类广义线性相位 FIR · 对称/反对称与长度奇偶决定强制零点，也决定能否做高通或低通。</figcaption></figure>

直流处把权重直接相加，反对称抽头必然两两抵消。到了半采样率，每隔一拍符号翻转。偶长度的对称抽头分处奇偶位置，也必然抵消。因此要在半采样率保留增益的普通对称高通，应选奇数个抽头。

例如已有五点对称低通，想得到与它时间对齐的互补高通，应从延迟两拍的原信号中减去低通结果。若直接拿当前值减，两个分量的相位中心不同，即使低频幅度很接近也无法按预期抵消。

## 同一条幅频曲线能有不同延迟吗

比较两组抽头 [1,2] 和 [2,1]。一组把更大的权重放在旧样本，另一组把它放在当前样本。输入一枚脉冲时，峰值到达的时刻相差一拍，但把频率响应取模平方会得到相同结果。

\[
\lvert H_1\rvert^2=\lvert H_2\rvert^2=5+4\cos\omega
\]

在直流处幅度都是 3，在 π 处幅度都是 1。若输入为阶跃，第一拍的输出分别为 1 和 2，下一拍起才同为 3。幅频曲线能回答稳态正弦放大多少，却不足以决定启动过程。

<figure class="signal-figure"><img src="/images/signal819/bridges/6.svg" alt="同一条幅频曲线能有不同延迟吗，数字角频率（π）与两组共同的模平方" width="560" height="246"><figcaption>把第一个抽头固定，第二个抽头改成负值，交叉项也会改号。此时低频和高频的大小关系反过来。</figcaption></figure>

## 自编练习

- [平方后的振动为什么冒出直流](/wiki/basics/signal-processing/practice-23/)

[按主题浏览所有自编练习](../practice/) · [843 大纲与阅读路线](../reading/)

## 配套例题

- [2015 · 五　低通幅度为何产生反对称序列](/wiki/basics/signal-processing/2015-05/)
- [2015 · 七　Kaiser 高通的阶数为何要取偶数](/wiki/basics/signal-processing/2015-07/)
- [2016 · 五　Ⅳ 类 FIR 除去一个负一零点](/wiki/basics/signal-processing/2016-05/)
- [2017 · 五　怎样同时判断因果、稳定和无限长](/wiki/basics/signal-processing/2017-05/)
- [2017 · 八　同一高通指标的两条设计路线](/wiki/basics/signal-processing/2017-08/)
- [2018 · 六　由一个虚零点确定六抽头滤波器](/wiki/basics/signal-processing/2018-06/)
- [2019 · 七　用倒数配对补成最低阶 FIR](/wiki/basics/signal-processing/2019-07/)
- [2020 · 十　三抽头 FIR 的同幅异相实现](/wiki/basics/signal-processing/2020-10/)
- [2022 · 八　10 kHz 采样的 Kaiser 高通延迟多少](/wiki/basics/signal-processing/2022-08/)
- [2023 · 十　滑动求和与 Kaiser 低通的设计自由度](/wiki/basics/signal-processing/2023-10/)
- [2018 · 一·19　Hann 与 Blackman 的取舍](/wiki/basics/signal-processing/2018-01-19/)
- [2018 · 一·20　从幅度误差换算阻带衰减](/wiki/basics/signal-processing/2018-01-20/)
- [2019 · 六·2　实响应的频域对称性](/wiki/basics/signal-processing/2019-06-02/)
- [2020 · 六·4　窗形、窗长与群延迟](/wiki/basics/signal-processing/2020-06-04/)
- [2021 · 六·5　滑动平均的主瓣与旁瓣](/wiki/basics/signal-processing/2021-06-05/)
- [2022 · 六·1　全通系统与相位失真](/wiki/basics/signal-processing/2022-06-01/)
- [2023 · 七·2　实反对称 FIR 的端点](/wiki/basics/signal-processing/2023-07-02/)
