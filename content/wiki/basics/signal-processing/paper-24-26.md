{
  "title": "混频前的基带矩形",
  "description": "西安邮电大学 2021 · 第四题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题(1)

如图 2（a）所示系统，若输入信号

\[
f(t)=\frac{\sin t}{\pi t}
\]

\(s(t)=\cos(1000t)\)，低通滤波器的频率响应如图 2（b）所示，其相位特性 \(\varphi(\omega)=0\)。试求

（1）信号 \(f(t)\) 的频谱 \(F(j\omega)\)，画出其频谱图。

（2）信号 \(y_1(t)\) 的频谱 \(Y_1(j\omega)\)。

（3）输出信号 \(y(t)\) 的频谱 \(Y(j\omega)\)。

（4）输出信号 \(y(t)\)。

![题图](/images/signal819/diagrams/24-26.svg)

**本题各问**　**混频前的基带矩形**　·　[第一次混频的两份矩形](/wiki/basics/signal-processing/paper-24-27/)　·　[二次混频后的输出频谱](/wiki/basics/signal-processing/paper-24-28/)　·　[同步解调的时域输出](/wiki/basics/signal-processing/paper-24-29/)

## 解题过程

**本问**　混频前的基带矩形

已知 \(f(t)=\sin t/(\pi t)\)，求频谱并描述图形。

**第 1 步**　取单位高度、边界在正负 1 的矩形谱做反演。

\[
\frac1{2\pi}\int_{-1}^{1} e^{j\omega t}\,d\omega=\frac{\sin t}{\pi t}
\]

所得时域函数与题设相同，因此无需引入额外的调制系数。

**第 2 步**　直接对 \([-1,1]\) 的单位矩形作逆变换。

**第 3 步**　积分结果

\[
(e^{jt}-e^{-jt})/(2\pi jt)
\]

恰好得到题设信号。

![解答图](/images/signal819/diagrams/ans-24-26.svg)

## 作答

\(F\) 在 \(|\omega|<1\) 为一，带外零。原点波形值 \(1/\pi\) 可由矩形面积核对。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-25/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-27/)
