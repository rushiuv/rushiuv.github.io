{
  "title": "第 1 讲｜卷积与系统响应",
  "description": "传感器只受了一次冲击，读数为什么还会拖几拍？",
  "date": "2026-12-22",
  "layout": "signal-lesson",
  "question_bank": true,
  "lesson": 1,
  "weight": 1
}

## 一次敲击能告诉我们多少事

把加速度计固定在一块薄板上，轻轻敲一下。锤头已经离开，屏幕上的波形还在振荡。第二次敲击来得很快，前一次的振荡还没有停。此时屏幕上某一个读数，究竟该算在哪一次敲击头上？

先做一个可重复的小实验。每隔相同的时间记一个数，称为一拍。只在第零拍给一个大小为 1 的输入，其余各拍都给 0。把输出依次记下来，这串数叫单位脉冲响应。这里测到的响应包括薄板、安装方式和读出电路，取决于你把输入端和输出端选在哪里。

要用这一串数据预测第二次实验，还要验证两个条件。把敲击力度加倍，整条响应也应加倍，同时施加两个输入得到的响应应等于各自响应之和，这叫线性。晚三拍再敲，响应形状不变，整体晚三拍，这叫时不变。若放大器已经削顶，第一条就不成立。若自动增益正在调整，第二条也可能失效。

## 卷积里的两个下标分别记什么

用 k 标记敲击发生的时刻，用 n 标记现在看屏幕的时刻。一个发生在第 k 拍的脉冲，到观察时已经过去 n−k 拍，所以要查响应表的第 n−k 项。表中记录的是单位力度的读数，还要乘上当时的实际力度。

\[
x[n]=\sum_k x[k]\,\delta[n-k]
\]

这行式子只是把输入拆开。固定 n 时，只有 k 等于 n 的那一项留下，因此拆完再加仍是原来的信号。利用线性和时不变性，每一项通过系统后的形状都已知。把所有贡献加起来，就得到零状态输出。

\[
y[n]=\sum_k x[k]\,h[n-k]
\]

画图时为什么要翻转？眼睛盯住同一个观察时刻，越晚发生的敲击，留给它演变的时间越短。沿着 k 从左往右走，响应表就要从后往前查。若系统因果，负下标的响应全为零，尚未发生的敲击当然没有贡献。

<figure class="signal-figure"><a href="/images/signal819/diagrams/lti-chain.svg"><img loading="lazy" alt="LTI 系统的两种描述" src="/images/signal819/diagrams/lti-chain.svg"></a><figcaption>LTI 系统的两种描述 · 时域用卷积、频域用乘积；系统的一切性质都写在 h 或 H 里。</figcaption></figure>

## 三个样本怎样得到五个输出

设输入依次为 1、2、1，每次输入会在当前拍和随后两拍各留下一份等量贡献。下面每一行只追踪一次输入。横着读能看到它持续多久，竖着加就是屏幕上的读数。

|输入发生在|第 0 拍|第 1 拍|第 2 拍|第 3 拍|第 4 拍|
|---|---:|---:|---:|---:|---:|
|第 0 拍|1|1|1|0|0|
|第 1 拍|0|2|2|2|0|
|第 2 拍|0|0|1|1|1|
|输出|1|3|4|3|1|

先把滑块拖到第 2 拍，三次输入同时有贡献。再向右走一拍，最早的那份贡献刚好消失。这也解释了输入结束后为什么还有读数。最后一次输入发生在 L−1，响应还能延续 M−1 个间隔，连同第零拍共有 L+M−1 个位置。

<div class="signal-lab" data-lab="0">
<label>输出拍号 <output>2</output><input type="range" min="0" max="4" value="2" step="1"></label>
<canvas width="1200" height="490" role="img" aria-label="找出重叠的三项"></canvas>
<p aria-live="polite"></p>
</div>

刚才的响应左右对称，漏掉翻转也可能碰巧算对。把它改成 1、2、4，第 1 拍应该是第一份输入留下的 2，加上第二份输入刚产生的 2，合计 4。拿一组不对称的数据验证，最容易发现下标写反的问题。

## 已经充过电的电容怎样算

卷积默认实验开始时系统没有储能。假设读出电路每拍保留上次电压的一半，同时加上新输入。上一拍已有 8，接下来输入依次为 1、0、0。

\[
y[n]=\tfrac12 y[n-1]+x[n]
\]

先断开输入，余下的电压依次是 4、2、1，这部分叫零输入响应。再把原来的电压清零，只接入新脉冲，读数为 1、0.5、0.25，这部分叫零状态响应。两行逐项相加得到 5、2.5、1.25。直接代回递推式，第一拍也恰好是 5。

## 不重算一遍，怎样检查结果

每次敲击留下的总贡献是它的力度乘以响应表的总和。把求和次序交换，就能在不看每个中间值的情况下做一次总量检查。

\[
\sum_n y[n]=\left(\sum_n x[n]\right)\left(\sum_n h[n]\right)
\]

表中输入总和为 4，响应总和为 3，输出合计 12。若希望恒定输入通过后保持原值，就把三个权重都除以 3。此时刚启动的前两拍仍偏小，因为窗口里还缺历史样本。测直流增益时，应等窗口填满再读数。

## 一段记录怎样测出系统延迟

给系统发送三个样本 [1,2,−1]，接收端晚两拍出现 [1,2,−1]。若只盯着峰值，一次尖峰干扰就可能把测量带偏。更稳妥的做法是把整段已知波形沿接收记录滑动，每到一个位置就让对应样本相乘、求和。

\[
r[k]=\sum_n x[n]\,y[n+k]
\]

取 y=[0,0,1,2,−1]，超出记录的位置补零。对齐到第 2 拍时，三项乘积为 1、4、1，总和 6。早一拍时得到 0+2−2，晚一拍得到 2−2+0。按这里的定义，正的峰值位置表示接收端更晚。交换两个输入，峰的位置就会变号。

<figure class="signal-figure"><img src="/images/signal819/bridges/1.svg" alt="一段记录怎样测出系统延迟，位移 k（拍）与相关和" width="560" height="246"><figcaption>若发送的是无限重复的正弦，每隔一个周期都能对齐，相关峰无法唯一确定是哪一圈。测时延要选带有明显起止特征的记录。</figcaption></figure>

## 自编练习

- [初始静止要清空哪些数](/wiki/basics/signal-processing/practice-01/)
- [冲激压缩后面积为何会变](/wiki/basics/signal-processing/practice-02/)
- [冲激导数为什么会多一个负号](/wiki/basics/signal-processing/practice-07/)
- [乘上时钟信号还算线性吗](/wiki/basics/signal-processing/practice-10/)
- [两个冲激做卷积，位置与权重怎样合并](/wiki/basics/signal-processing/practice-12/)
- [从三角脉冲的折点读出二阶导数](/wiki/basics/signal-processing/practice-18/)
- [反折、压缩与平移怎样安排顺序](/wiki/basics/signal-processing/practice-19/)
- [阶跃里带负号，开关往哪边开](/wiki/basics/signal-processing/practice-21/)
- [变上限积分器能不能实时运行](/wiki/basics/signal-processing/practice-28/)
- [折线怎样写成几段斜坡的和](/wiki/basics/signal-processing/practice-31/)

[按主题浏览所有自编练习](../practice/) · [843 大纲与阅读路线](../reading/)

## 配套例题

- [2014 · 一　两条反馈支路怎样合成一个系统](/wiki/basics/signal-processing/2014-01/)
- [2014 · 三　从延时反馈拆出初值响应](/wiki/basics/signal-processing/2014-03/)
- [2015 · 一　输入撞上极点，为什么多出一个 n](/wiki/basics/signal-processing/2015-01/)
- [2016 · 四　二重零点与共振激励](/wiki/basics/signal-processing/2016-04/)
- [2017 · 三　半波整流经过带限微分器](/wiki/basics/signal-processing/2017-03/)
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
- [2018 · 一·1　因果性的时间判据](/wiki/basics/signal-processing/2018-01-01/)
- [2018 · 一·2　单位脉冲与卷积](/wiki/basics/signal-processing/2018-01-02/)
- [2018 · 一·3　相关与时间翻转](/wiki/basics/signal-processing/2018-01-03/)
- [2018 · 一·9　希尔伯特变换的相移方向](/wiki/basics/signal-processing/2018-01-09/)
- [2018 · 一·10　时移、串联与稳定性](/wiki/basics/signal-processing/2018-01-10/)
- [2021 · 六·1　周期信号的谐波响应](/wiki/basics/signal-processing/2021-06-01/)
