{
  "title": "第 5 讲｜FFT 蝶形与实序列打包",
  "description": "八点变换怎样复用两次四点计算？",
  "date": "2026-12-22",
  "layout": "signal-lesson",
  "question_bank": true,
  "lesson": 5,
  "weight": 5
}

## 八个频点里，哪些计算做了两遍

从八个样本算出八个频点，直接照定义做，每算一个频点就要把八个样本重新加权。仔细看第 1 格和第 5 格，它们只差半圈。多出来的半圈在第零拍没有影响，在第一拍使方向反转，到第二拍又转了完整一圈。于是两次计算中的偶数拍贡献完全相同，奇数拍贡献恰好相反。

这就是基 2 快速傅里叶变换可以节省计算的地方。FFT 算出的仍是同一组 DFT 数值，采样时长、频率格距和标度约定都没有因为算法变快而改变。

\[
W_N=e^{-j2\pi/N},\qquad W_N^{N/2}=-1
\]

## 先把偶数拍和奇数拍各算一次

令 N 为偶数。偶数拍下标写成 2m，奇数拍写成 2m+1。两种下标共有的部分每次跨两步，因此绕一圈只需要原来一半的步数。奇数拍额外多跨的一步，要在最后补一个旋转。

\[
E[k]=\sum_{m=0}^{N/2-1}x[2m]W_{N/2}^{mk}
\]

\[
O[k]=\sum_{m=0}^{N/2-1}x[2m+1]W_{N/2}^{mk}
\]

这两个半长变换每隔 N/2 格重复。把频点编号增加 N/2，两路计算都可原样复用，只有奇路外面的旋转因子变号。

\[
X[k]=E[k]+W_N^k O[k]
\]

\[
X[k+N/2]=E[k]-W_N^k O[k]
\]

<figure class="signal-figure"><a href="/images/signal819/diagrams/fft-butterfly.svg"><img loading="lazy" alt="基 2 FFT 蝶形" src="/images/signal819/diagrams/fft-butterfly.svg"></a><figcaption>基 2 FFT 蝶形 · 一次分解把 N 点 DFT 化为两个 N/2 点 DFT 加旋转因子蝶形，复杂度 N log N。</figcaption></figure>

图中交叉的两条线表示同一个乘积送往两个加法器，其中一路要取负。若在 MCU 上用原数组存结果，先把两路输入都读进临时变量，再写回和与差。提前覆盖上路会让下路读到刚算出来的新值。

## 让一个向量转动，观察两路怎样分配

取八点输入，只有前两个样本为 1。分开后，两路都是一个在第零拍的单位脉冲，四点变换每格都等于 1。这样就把其他变化都去掉了，只留下旋转因子的作用。

<div class="signal-lab" data-lab="4">
<label>蝶形编号 k <output>2</output><input type="range" min="0" max="3" value="2" step="1"></label>
<canvas width="1200" height="490" role="img" aria-label="把旋转因子画成向量"></canvas>
<p aria-live="polite"></p>
</div>

把 k 设为 0，两根向量同向，和为 2，差为 0。再设为 2，奇路顺时针转四分之一圈，变成 −j。于是第 2 格为 1−j，第 6 格为 1+j。它们互为共轭，符合实输入的频谱对称性。若两格恰好颠倒，先看正变换的指数符号。

## 为什么会出现 0、4、2、6 的读数顺序

把八个地址写成三位二进制。第一次分组看最低位的奇偶，第二次在各组内继续分，相当于检查第二位。第三次才轮到最高位。按这棵分组树一路读到末端，最先检查的位决定了最大的一次分组，于是地址的位序正好颠倒。

例如 3 写成 011，反过来是 110，对应 6。完整顺序为 0、4、2、6、1、5、3、7。这是常见原位时域抽选实现的输入顺序。若库函数已经完成了重排，调用前再排一次反而会乱。

八点需要三级，每级四个蝶形，共十二个蝶形。每级都只处理 N/2 对数据，级数随长度的以 2 为底的对数增长，这就解释了规模增大时节省的运算从何而来。

## 只做一次半长复数变换

当原始样本都是实数，可把偶数拍放在实部，奇数拍放在虚部。线性性给出复数变换结果 C 等于 E 加 jO。要把两路再分开，还需要第二个方程。利用各自实输入的共轭对称性，取镜像格再共轭，奇路前的 j 就会变号。

\[
E[k]=\frac{C[k]+C^*[-k]}2
\]

\[
O[k]=\frac{C[k]-C^*[-k]}{2j}
\]

负下标按半长变换的长度绕回。以 32 点实输入为例，打包后只有 16 格，第 3 格要和第 13 格配对。恢复两路后仍要做上面的蝶形，才能得到原来 32 点的频谱。

## 蝶形相加时为什么要留一位

八点定点变换的输入每拍都是 100。第一级把两个同号数相加得到 200，第二级变成 400，第三级的直流结果达到 800。原来 8 位有符号数够用，刚过第一级就可能溢出。

\[
X[0]=\sum_{n=0}^{7}x[n]=800
\]

以这组常数为例，每级多留一位，最后的 11 位有符号数可以表示 800。另一种做法是在足够宽的中间结果上，每级加完再右移一位，三级共缩小八倍，末级读到 100。

<figure class="signal-figure"><img src="/images/signal819/bridges/5.svg" alt="蝶形相加时为什么要留一位，蝶形级数与直流路径数值" width="560" height="246"><figcaption>如果加法先在窄寄存器里溢出，再右移已经太迟。实际复数蝶形还要核算旋转乘法的中间位宽和舍入误差，不能照搬常数输入的位宽结论。</figcaption></figure>

## 自编练习

- [两个旋转分量如何组成实余弦](/wiki/basics/signal-processing/practice-06/)
- [交替符号怎样搬动 FFT 的两半](/wiki/basics/signal-processing/practice-08/)
- [时域交替变号，为什么可用交换半谱实现](/wiki/basics/signal-processing/practice-22/)

[按主题浏览所有自编练习](../practice/) · [843 大纲与阅读路线](../reading/)

## 配套例题

- [2014 · 七　四点卷积与实序列 FFT 打包](/wiki/basics/signal-processing/2014-07/)
- [2015 · 八　复数打包怎样还原两路实序列](/wiki/basics/signal-processing/2015-08/)
- [2016 · 八　逆变换蝶形与双 DSP 加速比](/wiki/basics/signal-processing/2016-08/)
- [2017 · 七　偶数频点、时域折叠与倒位序](/wiki/basics/signal-processing/2017-07/)
- [2018 · 八　十六点倒位序中前一个样本是谁](/wiki/basics/signal-processing/2018-08/)
- [2019 · 八　五个频点能否确定八点序列](/wiki/basics/signal-processing/2019-08/)
- [2019 · 九　哪些蝶形级会出现 W₃₂⁶](/wiki/basics/signal-processing/2019-09/)
- [2020 · 八　共轭偶分量与频谱实部](/wiki/basics/signal-processing/2020-08/)
- [2020 · 九　两类蝶形与同址运算](/wiki/basics/signal-processing/2020-09/)
- [2022 · 九　一次正变换同时求 DFT 和 IDFT](/wiki/basics/signal-processing/2022-09/)
- [2023 · 九　奇实偶虚的 FFT 打包](/wiki/basics/signal-processing/2023-09/)
- [2018 · 一·18　偶数频点与半段配对](/wiki/basics/signal-processing/2018-01-18/)
- [2021 · 六·3　由全长变换恢复偶数拍](/wiki/basics/signal-processing/2021-06-03/)
- [2021 · 六·4　奇数频点为零的时域条件](/wiki/basics/signal-processing/2021-06-04/)
- [2022 · 六·3　32 点 FFT 的倒位序](/wiki/basics/signal-processing/2022-06-03/)
