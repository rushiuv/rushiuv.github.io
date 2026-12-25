{
  "title": "系统理想低通的截止点",
  "description": "西北工业大学 2020 · 第四题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题(2)

如图所示信号，已知

\[
f(t)=\frac{\sin(\frac\pi4 t)}{\pi t}
\]

\[
h(t)=\frac{\sin(\frac\pi8 t)}{\pi t}
\]

（1）求 \(F(j\omega)\) 并画出其频谱图。

（2）求 \(H(j\omega)\) 并画出其频谱图。

（3）求 \(Y(j\omega)\) 并画出其频谱图。

![题图](/images/signal819/diagrams/25-15.svg)

**本题各问**　[从抽样函数读输入谱宽](/wiki/basics/signal-processing/paper-25-15/)　·　**系统理想低通的截止点**　·　[采样周期未知时怎样画输出谱](/wiki/basics/signal-processing/paper-25-17/)

## 解题过程

**本问**　系统理想低通的截止点

求

\[
h(t)=\sin(\pi t/8)/(\pi t)
\]

 的频率响应并作图。

**第 1 步**　设矩形通带半宽为 \(B\)、增益为 1。直接做反变换。

\[
\frac1{2\pi}\int_{-B}^B e^{j\omega t}d\omega=\frac{\sin Bt}{\pi t}
\]

比较分子中的角频率即可读出两侧边界。

**第 2 步**　由矩形谱与抽样函数的变换对，正弦的角频率给出半宽，分母 \(\pi t\) 使通带高度为一。

**第 3 步**

\[
H(j\omega)=u(\omega+\pi/8)-u(\omega-\pi/8)
\]

![系统理想低通的截止点](/images/signal819/papers/paper-25-16.svg)

## 作答

横轴在 \(\pm\pi/8\) 作竖边，内部高度一，外面为零。通带宽度只有原输入矩形谱的一半。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-15/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-17/)
