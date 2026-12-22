{
  "title": "第 6 讲｜FIR、窗函数与群延迟",
  "description": "五点平均能滤掉哪些振动，又会把信号拖后多久？",
  "date": "2026-12-22",
  "layout": "signal-lesson",
  "question_bank": true,
  "lesson": 6,
  "weight": 6
}

## 把平均写成向量求和

长度 L 的滑动平均每项权重 1/L。在频率 ω 处，相邻抽头相差 ω。L 个向量正好围成一圈时，输出为零。

几何求和得到 \(H=e^{-j\omega(L-1)/2}\sin(L\omega/2)/(L\sin(\omega/2))\)。前一项给出延迟，后一项控制实幅度与符号。

<figure class="signal-figure"><a href="/images/signal819/diagrams/fir-types.svg"><img loading="lazy" alt="四类广义线性相位 FIR" src="/images/signal819/diagrams/fir-types.svg"></a><figcaption>四类广义线性相位 FIR · 对称/反对称与长度奇偶决定强制零点，也决定能否做高通或低通。</figcaption></figure>

## 拖长平均窗口

采样 1000 Hz，五点平均的第一个零点是 200 Hz，群延迟两拍即 2 ms。改成十点，首零降为 100 Hz，延迟升到 4.5 ms。

观察主瓣外的波纹。把窗口加长主要改变横向尺度。若要进一步压制旁瓣，可以减小两端权重，代价是主瓣变宽。

<div class="signal-lab" data-lab="5">
<label>平均长度 L <output>5</output><input type="range" min="2" max="21" value="5" step="1"></label>
<canvas width="1200" height="490" role="img" aria-label="拖长平均窗口"></canvas>
<p aria-live="polite"></p>
</div>

## 从理想频响反推抽头

理想矩形低通反变换得到无限长 sinc。把中心移到 M/2，再乘有限窗。若要高通，可用中心单位脉冲减去低通，中心抽头按极限计算。

偶长度对称抽头在 π 处两两抵消。反对称抽头在零频总和为零。先查这两个端点，再选长度与窗，能提前排除做不成的滤波器。

## 配套例题

- [2015 · 五　低通幅度为何产生反对称序列](/wiki/basics/signal-processing/2015-05/)
- [2015 · 七　Kaiser 高通的阶数为何要取偶数](/wiki/basics/signal-processing/2015-07/)
- [2016 · 五　Ⅳ 类 FIR 除去一个负一零点](/wiki/basics/signal-processing/2016-05/)
- [2017 · 五　怎样同时判断因果、稳定和无限长](/wiki/basics/signal-processing/2017-05/)
- [2017 · 八　同一高通指标的两条设计路线](/wiki/basics/signal-processing/2017-08/)
- [2018 · 一　二十个判断与短算题逐项拆解](/wiki/basics/signal-processing/2018-01/)
- [2018 · 六　由一个虚零点确定六抽头滤波器](/wiki/basics/signal-processing/2018-06/)
- [2019 · 七　用倒数配对补成最低阶 FIR](/wiki/basics/signal-processing/2019-07/)
- [2020 · 六　数字频率折回、循环移位与高通选择](/wiki/basics/signal-processing/2020-06/)
- [2020 · 十　三抽头 FIR 的同幅异相实现](/wiki/basics/signal-processing/2020-10/)
- [2022 · 八　10 kHz 采样的 Kaiser 高通延迟多少](/wiki/basics/signal-processing/2022-08/)
- [2023 · 十　滑动求和与 Kaiser 低通的设计自由度](/wiki/basics/signal-processing/2023-10/)
