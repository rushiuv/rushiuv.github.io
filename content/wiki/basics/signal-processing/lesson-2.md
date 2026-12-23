{
  "title": "第 2 讲｜极点、零点与稳定性",
  "description": "相同的分式，为什么既可能稳定，也可能发散？",
  "date": "2026-12-22",
  "layout": "signal-lesson",
  "question_bank": true,
  "lesson": 2,
  "weight": 2
}

## 一根反馈线能记住多久

每毫秒读一次温度，新的读数有些抖动。一个简单办法是保留上一拍的部分结果，再加上当前读数。电路只存了一个数，却可以让很久以前的输入影响今天的输出。要知道影响还剩多少，先把新输入关掉，看旧值如何退去。

\[
y[n]=x[n]+p\,y[n-1]
\]

从静止开始，给一个单位脉冲。第一拍得到 1，第二拍得到 p，第三拍得到它的平方。递推每多走一步就再乘一个 p。正数保留原来方向，负数让方向交替，绝对值决定包络长大还是缩小。

\[
h[n]=p^n u[n]
\]

## 为什么要给每一拍乘上一个权重

假设把响应表装进一个表达式，既想保留每一项的大小，又想记住它排在第几拍。给第 n 项乘上 z 的负 n 次方，就能让延迟一拍对应乘一次 z 的倒数。原来带下标的递推关系因此可以写成代数关系。

\[
H(z)=1+pz^{-1}+p^2z^{-2}+\cdots
\]

把整行乘以 p/z，恰好得到去掉首项的原式。两行相减得到下面的分式。做这一步的前提是尾项真的趋于零，所以分式和它的收敛范围必须一起写。

\[
H(z)=\frac{z}{z-p},\qquad |z|>|p|
\]

分母为零且没有约掉的点叫极点。对于这个例子，极点的位置直接给出了每拍的保留系数。分子在原点为零，若 p 也为零则发生约分，此时系统只是把输入原样传给输出。

<figure class="signal-figure"><a href="/images/signal819/diagrams/roc-zplane.svg"><img loading="lazy" alt="ROC、因果性与稳定性" src="/images/signal819/diagrams/roc-zplane.svg"></a><figcaption>ROC、因果性与稳定性 · 因果看 ROC 是否向外延伸，稳定看单位圆是否落在 ROC 内。</figcaption></figure>

## 拖动极点，先看单个脉冲再看持续输入

把 p 放在 0.8，经过十个间隔，最初那一份还剩约 0.107。改成 −0.8，衰减速度没变，奇数拍却都换了方向。再试 1.05，哪怕输入只来了一次，余下的读数也会越来越大。

<div class="signal-lab" data-lab="1">
<label>反馈系数 p <output>0.8</output><input type="range" min="-1.1" max="1.1" value="0.8" step="0.05"></label>
<canvas width="1200" height="490" role="img" aria-label="把极点拖过单位圆"></canvas>
<p aria-live="polite"></p>
</div>

最容易误判的是 p 等于 1。单次敲击只留下恒定的 1，看上去没有发散。可是每拍都送入 1，输出便是 1、2、3……输入始终有界，输出却可以任意大。判断有界输入有界输出稳定性，单看一次脉冲有没有超过量程还不够。

\[
|y[n]|\leq \max_k |x[k]|\sum_m |h[m]|
\]

响应绝对值的总和有限，右边就给出了与观察时间无关的上限。对离散 LTI 系统，这个绝对可和条件也等价于 Z 变换的绝对收敛域包含单位圆。

## 同一个分式为什么能代表两条序列

让 p 等于 2。若向过去查输入，响应从第零拍向右增长，收敛域在半径 2 以外。换一个方向，把分式按 z 的正幂展开。

\[
\frac{z}{z-2}=-\frac z2-\frac{z^2}{4}-\cdots,\qquad |z|<2
\]

正一次幂对应第 −1 拍，正二次幂对应第 −2 拍。这条左边序列的绝对和为 1，稳定却需要未来的输入。在实时控制器里无法照此直接运行。看到圆外极点时，先问有没有规定因果性，才能决定是否可以直接判不稳定。

## 从圆上的距离读出放大倍数

向稳定系统送入一个复正弦，每延迟一拍就少转一个固定的角度。把所有延迟分量相加，公共的振荡可以提出去，剩下的复数恰好是把 z 放在单位圆上得到的频率响应。

\[
|H(e^{j\omega})|=\frac{1}{|e^{j\omega}-p|}
\]

取 p 为 0.8。直流对应圆上最右端，距离为 0.2，增益达到 5。正负交替的输入对应最左端，距离为 1.8，增益约为 0.56。若用这条反馈线平滑温度，输入端还要乘 0.2 才能保持直流读数不变。

连续系统的自然响应按指数演变。每隔 T 秒取样，保留系数为 \(e^{sT}\)，因此左半平面的衰减模态会落进单位圆。做过零极点约分时，传递函数只描述端口可见的行为，内部储能是否衰减还要回到状态方程检查。

## 单边变换怎样把初值带进来

先给一阶电路充电，然后断开电源。把输出电压记为 y，它在零时刻的左极限为 3。若只写传递函数乘输入，输入为零就会得出零输出。要找回那份电压，应从包含初值的微分方程开始。

\[
\mathcal L_+\{y'\}=sY(s)-y(0^-)
\]

若 y′+2y=0，代入得 (s+2)Y=3。正时间的解为 3e⁻²ᵗ。每经过 0.5 秒只剩上一时刻的约 36.8%。这条曲线描述原先的储能如何消退，极点决定衰减速度，初始电压决定曲线高度。

<figure class="signal-figure"><img src="/images/signal819/bridges/2.svg" alt="单边变换怎样把初值带进来，时间（秒）与剩余电压" width="560" height="246"><figcaption>若零时刻另外打入一枚冲激，左右极限可能不相等。把方程在零点两侧积分，先算出跳变量，再核对所用初值是哪一侧。</figcaption></figure>

## 自编练习

- [从系统函数写出微分方程](/wiki/basics/signal-processing/practice-16/)
- [同一个极点怎样给出两种时间方向](/wiki/basics/signal-processing/practice-17/)
- [衰减振荡的极点在复平面哪里](/wiki/basics/signal-processing/practice-29/)
- [从阶跃响应反推传递函数](/wiki/basics/signal-processing/practice-30/)
- [求导时何时必须补一个冲激](/wiki/basics/signal-processing/practice-32/)

[按主题浏览所有自编练习](../practice/) · [843 大纲与阅读路线](../reading/)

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
- [2018 · 一·4　单边周期信号的拉普拉斯变换](/wiki/basics/signal-processing/2018-01-04/)
- [2018 · 一·5　周期选样的 Z 变换](/wiki/basics/signal-processing/2018-01-05/)
- [2018 · 一·7　最小相位系统的零极点](/wiki/basics/signal-processing/2018-01-07/)
- [2018 · 一·8　差分方程的交替稳态](/wiki/basics/signal-processing/2018-01-08/)
- [2018 · 一·11　从反馈框图判断稳定性](/wiki/basics/signal-processing/2018-01-11/)
- [2018 · 一·13　稳定的幅度均衡器](/wiki/basics/signal-processing/2018-01-13/)
- [2019 · 六·1　自相关序列的零极点图](/wiki/basics/signal-processing/2019-06-01/)
- [2019 · 六·3　全通级联与零点反射](/wiki/basics/signal-processing/2019-06-03/)
- [2023 · 七·1　实序列自相关的 Z 变换](/wiki/basics/signal-processing/2023-07-01/)
