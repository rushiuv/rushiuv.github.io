{
  "title": "双边指数的频谱为何没有尖角",
  "description": "北京邮电大学 2021 年 · 第四题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(e^{-\alpha|t|}\) 的傅里叶变换并画谱，\(\alpha>0\)。

![双边指数的频谱为何没有尖角](/images/signal819/papers/paper-04-20.svg)

<div class="solve-flow" aria-label="推导顺序"><span>左右积分</span><span>共轭相加</span><span>实偶圆顶</span></div>

## 原理与推导

分成负时间和正时间分别积分，得到共轭的一对分式。虚部相消，这也符合实偶信号的对称性。

\[
F(\omega)=\frac1{\alpha-j\omega}+\frac1{\alpha+j\omega}=\frac{2\alpha}{\alpha^2+\omega^2}
\]

## 结论与核对

零频峰值 \(2/\alpha\)，在 \(\pm\alpha\) 降至一半，远处按频率平方的倒数衰减。频谱顶端导数为零，须画成圆顶，不能照搬时域尖角。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-19/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-21/)
