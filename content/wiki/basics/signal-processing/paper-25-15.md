{
  "title": "从抽样函数读输入谱宽",
  "description": "西北工业大学 2020 · 第四题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题(1)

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

**本题各问**　**从抽样函数读输入谱宽**　·　[系统理想低通的截止点](/wiki/basics/signal-processing/paper-25-16/)　·　[采样周期未知时怎样画输出谱](/wiki/basics/signal-processing/paper-25-17/)

## 解题过程

**本问**　从抽样函数读输入谱宽

求

\[
f(t)=\sin(\pi t/4)/(\pi t)
\]

 的傅里叶变换并作图。

**第 1 步**　先明确变换中的指数符号和频率单位。对普通连续时间信号，正变换写为

\[
X(j\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt
\]

可先处理各个简单分量，再按线性关系合成。若存在周期项，需另用冲激谱表示。

**第 2 步**　将高度一的矩形谱从 \(-a\) 积到 \(a\)，逆变换为 \(\sin(at)/(\pi t)\)。

**第 3 步**　比对自变量知 \(a=\pi/4\)。

**第 4 步**

\[
F(j\omega)=u(\omega+\pi/4)-u(\omega-\pi/4)
\]

![从抽样函数读输入谱宽](/images/signal819/papers/paper-25-15.svg)

## 作答

在正负 \(\pi/4\) 之间画高一的水平线，外部归零。面积除以 \(2\pi\) 为四分之一，与 \(f(0)\) 相符。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-14/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-16/)
