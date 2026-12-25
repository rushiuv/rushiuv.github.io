{
  "title": "一个延迟减法消除无限次回声",
  "description": "中国海洋大学 2021 · 第八题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题

如果某一礼堂有明显的回音，那么一个初始的声音冲激之后将会跟着一些衰减了的原声音冲激（即回音），这些回音在空间间隔上都是有规律分布的。对这一现象常常使用的模型是一个线性时不变系统，该系统的单位冲激响应由一冲激串组成

\[
h(t)=\sum_{k=0}^\infty e^{-kT}\delta(t-kT)
\]

其中，\(T\) 表示回波发生的间隔。\(e^{-kT}\) 表示初始声音冲激产生的第 \(k\) 次回波的增益因子。

假定 \(x(t)\) 代表原声音信号（比如某一乐队发出的音乐），\(y(t)\) 表示实际听到的由录音设备获得的未经回音消除处理的信号。为了获得高质量的舞台录音效果，必须对录音设备所检测到的声音进行处理，以消除回音。设 \(G(j\omega)\) 代表用来处理检测到的声音信号的线性时不变系统的频率响应，请问如何选取 \(G(j\omega)\)，使得回声被完全消除，以使得到的信号是原来舞台声音的准确再现。

## 解题过程

礼堂冲激响应为

\[
h(t)=\sum_{k=0}^\infty e^{-kT}\delta(t-kT)
\]

\(T>0\)。求恢复原声的后处理频响。

**第 1 步**　把每相邻两次反射的衰减与延迟合并为一个因子。

\[
q=e^{-T}e^{-j\omega T},\qquad H=1+q+q^2+\cdots
\]

因为模小于 1，录音谱乘以 \(1-q\) 后除首项外全部相消。

**第 2 步**　每次回声比上次多一段延时和一次衰减。

**第 3 步**　令

\[
q=e^{-T}e^{-j\omega T}
\]

则 \(|q|<1\)，全部响应相加为 \(H=1/(1-q)\)。

**第 4 步**　级联逆系统应满足 \(GH=1\)。

**第 5 步**

\[
G(j\omega)=1-e^{-T}e^{-j\omega T}
\]

## 作答

把录音减去其延迟 \(T\) 且衰减 \(e^{-T}\) 的副本，即

\[
x(t)=y(t)-e^{-T}y(t-T)
\]

逐项对齐后只剩直达声，依赖回声严格等间距、等比例。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-17/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)
