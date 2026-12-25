{
  "title": "正弦时标是否允许交换时移",
  "description": "华南理工大学 2021 · 第一题第1小题 · 解答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 解答题 · 第一题第1小题

已知连续时间系统 \(y(t)=x(\sin t)\)，试判断该系统是否为线性系统？是否为时不变系统？请写出判断过程。

**本题各问**　[按正弦时刻取样是否线性](/wiki/basics/signal-processing/paper-13-01/)　·　**正弦时标是否允许交换时移**

## 解题过程

**本问**　正弦时标是否允许交换时移

判断 \(y(t)=x(\sin t)\) 是否时不变。

**第 1 步**　取 \(x(t)=t\)，延迟量取 \(\pi\)。先延迟输入得到 \(\sin t-\pi\)，先作用系统再延迟得到 \(\sin(t-\pi)\)。在 \(t=0\) 时前者为 \(-\pi\)，后者为零。

**第 2 步**　输入推迟 \(d\) 后得到 \(x(\sin t-d)\)。

**第 3 步**　若让输出推迟 \(d\)，得到 \(x(\sin(t-d))\)。

**第 4 步**　令 \(x(t)=t\)，\(d=\pi\)，在零时刻分别求值。

**第 5 步**

\[
\sin0-\pi=-\pi,\qquad\sin(-\pi)=0
\]

## 作答

两种次序得值不同，故时变。一次反例足以否定对所有输入和延迟成立的时不变性。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-01/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-02/)
