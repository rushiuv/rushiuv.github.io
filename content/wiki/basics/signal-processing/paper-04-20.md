{
  "title": "双边指数的频谱为何没有尖角",
  "description": "北京邮电大学 2021 · 第四题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第2小题

双边指数信号可表示为 \(f(t)=e^{-\alpha|t|}\)（\(-\infty<t<\infty\)），其中 \(\alpha>0\)。

（1）请画出该信号的波形图。

（2）求信号 \(f(t)\) 的傅里叶变换，并画出该信号的频谱图。

**本题各问**　[双边指数的尖顶](/wiki/basics/signal-processing/paper-04-19/)　·　**双边指数的频谱为何没有尖角**

## 解题过程

**本问**　双边指数的频谱为何没有尖角

求 \(e^{-\alpha|t|}\) 的傅里叶变换并画谱，\(\alpha>0\)。

**第 1 步**　令两个半轴上的指数衰减分别对应不同符号。

\[
F=\int_{-\infty}^0e^{(\alpha-j\omega)t}dt+\int_0^\infty e^{-(\alpha+j\omega)t}dt
\]

正的衰减参数保证两端的指数边界项都为零。

**第 2 步**　分成负时间和正时间分别积分，得到共轭的一对分式。

**第 3 步**　虚部相消，这也符合实偶信号的对称性。

**第 4 步**

\[
F(\omega)=\frac1{\alpha-j\omega}+\frac1{\alpha+j\omega}=\frac{2\alpha}{\alpha^2+\omega^2}
\]

![双边指数的频谱为何没有尖角](/images/signal819/papers/paper-04-20.svg)

## 作答

零频峰值 \(2/\alpha\)，在 \(\pm\alpha\) 降至一半，远处按频率平方的倒数衰减。频谱顶端导数为零，须画成圆顶，不能照搬时域尖角。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-19/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-21/)
