{
  "title": "单侧斜坡补成对称三角形的频谱",
  "description": "西南交通大学 2021 · 第一题第7小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第7小题

设如下图（a）所示信号 \(x(t)\) 的频谱

\[
X(j\omega)=R(\omega)+jI(\omega)
\]

 已知，则图（b）所示信号 \(y(t)\) 的频谱为（　）。

**A.** \(R(\omega)\)

**B.** \(jI(\omega)\)

**C.** \(2R(\omega)\)

**D.**

\[
2R(\omega)\cos(\omega)
\]

![题图](/images/signal819/diagrams/26-07.svg)

## 解题过程

实信号 \(x\) 从零时高度 2 线性下降到 1 秒时的零，其余为零，频谱 \(R+jI\)。\(y\) 为半宽 1、高 1 的对称三角形，求其频谱。

**第 1 步**　对单位高度的偶三角形可写成

\[
y(t)=\tfrac12[x(t)+x(-t)]
\]

故正频率谱与其共轭相加再除以二，虚部正好抵消。若取两者之差则得到奇部。

**第 2 步**　正负时间各取原信号和反转信号的一半，正好得到题图三角形，孤立端点不影响频谱。

**第 3 步**　对实信号，时间反转将频谱变成共轭。

## 作答

选 A，

\[
Y=(X+X^*)/2=R
\]

由于波形取了平均，结果没有额外的二倍系数。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-06/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-08/)
