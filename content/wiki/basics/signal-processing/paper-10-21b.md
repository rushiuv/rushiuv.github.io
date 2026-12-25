{
  "title": "无失真传输的时域条件",
  "description": "国防科技大学 2021 · 第二题第6小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第6小题

某连续时间系统的频率响应 \(H(j\omega)\) 满足＿＿，或者系统的单位冲激响应 \(h(t)\) 满足＿＿时，该系统为无失真传输系统。

**本题各问**　[无失真传输的频响条件](/wiki/basics/signal-processing/paper-10-21/)　·　**无失真传输的时域条件**

## 解题过程

**本问**　无失真传输的时域条件

若连续 LTI 系统对任意输入都实现 \(y(t)=Ax(t-t_0)\)，冲激响应应满足什么条件？

**第 1 步**　先把无失真输出写成原信号的比例缩放与整体平移。

\[
y(t)=Kx(t-t_d)\quad\Rightarrow\quad H(j\omega)=Ke^{-j\omega t_d}
\]

这个等式只需在输入占用的频带内成立。核对每个分量的增益和延迟是否一致。

**第 2 步**　用单位冲激作测试输入，系统只能把冲激移动到 \(t_0\) 并把面积乘上 \(A\)。

**第 3 步**　代回卷积式，恰好只取到 \(t-t_0\) 的输入值。

**第 4 步**

\[
h(t)=A\delta(t-t_0)
\]

## 作答

\(A\) 非零。若只在指定频带要求无失真，带外仍可有其他响应，此时完整的冲激响应未必是一根冲激。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-21/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-22/)
