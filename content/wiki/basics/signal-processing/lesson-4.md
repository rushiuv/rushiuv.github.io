{
  "title": "第 4 讲｜从 DTFT 到 DFT",
  "description": "补零之后峰更漂亮，为什么还分不开两条谱线？",
  "date": "2026-12-22",
  "layout": "signal-lesson",
  "question_bank": true,
  "lesson": 4,
  "weight": 4
}

## 屏幕上的峰为什么落在两个格子之间

只采 16 个点，做一次 16 点变换。再在末尾补 84 个零，做一次 100 点变换。第二张频谱上的峰看起来更尖，读出的频率也更接近信号源设定值。要判断这次操作究竟改善了什么，先把两个长度分开。L 是真正测量的样本数，N 是计算时要询问多少个频率。

想知道记录里有没有某个频率，可以让每一个样本乘上反方向旋转的参考信号，再把结果加起来。如果输入恰好以该频率旋转，各拍的相位被抵消，求和时方向一致。频率稍有偏差，累积起来的相位差就会让向量彼此抵消。

\[
X(e^{j\omega})=\sum_{n=0}^{L-1} x[n]e^{-j\omega n}
\]

这个式子可以代入任意实数频率。时间是离散的，频率仍可以连续变化。转过一整圈后，所有整数次幂都回到原值，所以只画一个周期就够了。

## 把一条连续曲线读成一列数

把一圈均分成 N 份，依次读取刚才那条曲线，就得到 DFT。这里假设 N 不小于 L，缺少的样本补零。

\[
\omega_k=\frac{2\pi k}{N},\qquad X[k]=X(e^{j\omega_k})
\]

<figure class="signal-figure"><a href="/images/signal819/diagrams/dft-sampling.svg"><img loading="lazy" alt="DTFT 与 DFT 的采样关系" src="/images/signal819/diagrams/dft-sampling.svg"></a><figcaption>DTFT 与 DFT 的采样关系 · DFT 是 DTFT 在一个周期内的 N 点采样，频域采样对应时域周期延拓。</figcaption></figure>

若采样率为 1600 Hz，16 个格子每格相隔 100 Hz。编号 15 的格子写成 1500 Hz 或 −100 Hz 都能给出相同的离散旋转。对实信号，正负频率成共轭对，画单边谱时通常把这两份合在一起。直流和偶数 N 的第 N/2 格各自只有一份，不能再乘二。

## 补零能找准峰，为什么不能把两个峰分开

设每拍转 0.23 圈，只记录 16 拍。最近的十六分之一格是 0.25。每拍差 0.02 圈，最后一拍已经差 0.30 圈，求和长度就小于 16。改用 100 个格子，第 23 格恰好对准，16 个向量都同向。

<div class="signal-lab" data-lab="3">
<label>DFT 点数 N <output>32</output><input type="range" min="16" max="128" value="32" step="4"></label>
<canvas width="1200" height="490" role="img" aria-label="固定十六个样本，只改变 N"></canvas>
<p aria-live="polite"></p>
</div>

接下来固定输入，只移动参考频率。把频率差写成每拍相差的圈数 Δ。每个向量相对于前一个都转过相同角度，求和就是一个等比数列。

\[
|X|=\left|\frac{\sin(\pi L\Delta)}{\sin(\pi\Delta)}\right|
\]

当 Δ 为零时取极限，峰值为 L。向两侧各偏 1/L，向量刚好围成完整的一圈，总和为零。两个首零之间的宽度与实际观察的长度有关，式子里根本没有 N。

\[
\Delta f_{\rm grid}=\frac{f_s}{N},\qquad B_{\rm null}=\frac{2f_s}{L}
\]

回到 1600 Hz 的采样率。补到 100 点，格距从 100 Hz 缩到 16 Hz，矩形窗主瓣的两首零间距仍为 200 Hz。若真的采到 100 个样本，后者才会缩到 32 Hz。两条近频分量能否看清还受幅度差、相位、噪声和窗形影响，格距本身不足以保证分辨能力。

## 频域相乘时，尾巴为什么跑到开头

N 点旋转因子每隔 N 拍重复。对它而言，第 128 拍与第零拍在 128 点变换中具有相同的权重。先做两次 DFT、逐格相乘、再反变换，得到的线性卷积会按这个周期叠起来。

\[
w_N[n]=\sum_{m\in\mathbb Z} y[n+mN]
\]

长度 100 和 40 的两段记录，线性卷积的下标从 0 到 138。用 128 点计算，128 到 138 叠到 0 到 10。用 100 点计算，100 到 138 叠到 0 到 38。两份结果都能直接读取且保证未受折回影响的部分是 39 到 99。

这次补零的目的又变了。把两段都补到至少 139 点，就能给尾部留下实际存放的位置。想检查这个边界，可以让两个输入都只在最后一拍取 1，观察输出那个孤立的 1 出现在 138、10 还是 38。

## 幅度谱上为什么要除以样本数

用八个样本测量一条幅度为 3 的余弦，记录里刚好包含一整圈。正频率那一项每拍贡献 1.5，八拍同向累积得到 12。另一半在负频率处也得到 12。若直接把 12 标成振幅，换个记录长度读数就会变化。

\[
A=\frac{2\lvert X[k]\rvert}{L}
\]

这条公式用于矩形窗、正变换不归一化、频率对齐并且正负频率分开的实余弦。补零后分母仍是有效样本数 L。对于常数 3，八拍的直流格为 24，除以 8 已经还原 3，不能再乘 2。

<figure class="signal-figure"><img src="/images/signal819/bridges/4.svg" alt="幅度谱上为什么要除以样本数，频点 k与八点变换的模" width="560" height="246"><figcaption>加窗之后要计算窗权重总和。若两份谱重叠或信号偏离频点，还要考虑泄漏，单纯改分母无法消除全部误差。</figcaption></figure>

## 自编练习

- [从时域能量检查频谱归一化](/wiki/basics/signal-processing/practice-05/)
- [周期信号的平均功率怎样分摊](/wiki/basics/signal-processing/practice-11/)
- [两个离散频率的共同记录长度](/wiki/basics/signal-processing/practice-14/)
- [从表格卷积追踪每一对下标](/wiki/basics/signal-processing/practice-24/)

[按主题浏览所有自编练习](../practice/) · [843 大纲与阅读路线](../reading/)

## 配套例题

- [2014 · 七　四点卷积与实序列 FFT 打包](/wiki/basics/signal-processing/2014-07/)
- [2015 · 六　每周期五个样本，七条谱线怎样折叠](/wiki/basics/signal-processing/2015-06/)
- [2016 · 六　八个频率样本重建怎样的 FIR](/wiki/basics/signal-processing/2016-06/)
- [2017 · 七　偶数频点、时域折叠与倒位序](/wiki/basics/signal-processing/2017-07/)
- [2018 · 二　两个 sinc 相乘得到梯形谱](/wiki/basics/signal-processing/2018-02/)
- [2020 · 七　把窄带谱放大五倍再做 DFT](/wiki/basics/signal-processing/2020-07/)
- [2020 · 八　共轭偶分量与频谱实部](/wiki/basics/signal-processing/2020-08/)
- [2023 · 四　用两路抽取的相位找回十二个频点](/wiki/basics/signal-processing/2023-04/)
- [2018 · 一·12　直流值与帕塞瓦尔关系](/wiki/basics/signal-processing/2018-01-12/)
- [2018 · 一·16　两种长度的循环卷积](/wiki/basics/signal-processing/2018-01-16/)
- [2018 · 一·17　实余弦的 DFT 谱线](/wiki/basics/signal-processing/2018-01-17/)
- [2019 · 六·4　三点频域取样与时域折叠](/wiki/basics/signal-processing/2019-06-04/)
- [2019 · 六·5　Hann 窗的分辨率与 FFT 格距](/wiki/basics/signal-processing/2019-06-05/)
- [2020 · 六·3　四点 DFT 与循环移位](/wiki/basics/signal-processing/2020-06-03/)
- [2022 · 六·4　重叠保留法的有效输出](/wiki/basics/signal-processing/2022-06-04/)
- [2023 · 七·4　实频谱约束与循环移位](/wiki/basics/signal-processing/2023-07-04/)
