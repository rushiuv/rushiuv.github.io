{
  "title": "双边相位怎样处理负幅值",
  "description": "西安邮电大学 2021 · 第三题(2b) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题(2b)

已知周期信号

\[
f(t)=1-\frac12\cos(\frac\pi4t-\frac23\pi)+\frac14\sin(\frac\pi3t-\frac16\pi)
\]

（1）求该周期信号的基波周期 \(T\) 和基波角频率 \(\Omega\)。

（2）画出该周期信号的双边振幅频谱图和相位频谱图。

**本题各问**　[两个角频率决定共同周期](/wiki/basics/signal-processing/paper-24-22/)　·　[基频位置可以没有谱线](/wiki/basics/signal-processing/paper-24-23/)　·　[指数级数双边幅谱](/wiki/basics/signal-processing/paper-24-24/)　·　**双边相位怎样处理负幅值**

## 解题过程

**本问**　双边相位怎样处理负幅值

给

\[
\begin{aligned}&f=1-\cos(\pi t/4-2\pi/3)/2\\&\quad +\sin(\pi t/3-\pi/6)/4\end{aligned}
\]

画相谱。

**第 1 步**　统一分母后，两项角频率分别为 \(3\pi/12\)、\(4\pi/12\)。3 和 4 的最大公因数为 1，所以这两条谱线分别落在第 3、4 次谐波。常数项只占第零次。

**第 2 步**　负余弦相位加 \(\pi\) 后为 \(\pi/3\)。

**第 3 步**　正弦改为余弦须减 \(\pi/2\)，正四次相位为 \(-2\pi/3\)。

**第 4 步**　负侧系数取共轭。

![双边相位怎样处理负幅值](/images/signal819/papers/paper-24-25.svg)

## 作答

按负四、负三、零、正三、正四排列，相位为

\[
2\pi/3,-\pi/3,0,\pi/3,-2\pi/3
\]

其余无谱线处相位未定义。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-24/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-26/)
