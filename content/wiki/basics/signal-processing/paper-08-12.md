{
  "title": "半周期矩形为何只剩奇次正弦",
  "description": "广东工业大学 2021 · 第三题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第1小题

已知 \(f(t)\) 为周期信号，\(f(t)\) 的周期为 2，且为

\[
f(t)=\begin{cases}1,&0<t\le1\\0,&1<t<2\end{cases}
\]

求 \(f(t)\) 的三角形式傅里叶级数。

## 解题过程

周期为 2，每周期前半取 1、后半取 0。求三角傅里叶级数。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　基频为 \(\pi\)，平均值为 \(1/2\)。

**第 3 步**　只在 0 到 1 积分，余弦项积分为零。

**第 4 步**　正弦项系数为 \([1-(-1)^n]/(n\pi)\)，偶数阶抵消，奇数阶加倍。

## 作答

\[
f(t)\sim\tfrac12+\sum_{m=0}^\infty\frac{2\sin[(2m+1)\pi t]}{(2m+1)\pi}
\]

在跳变处级数收敛到左右极限平均数 \(1/2\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-11/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-13/)
