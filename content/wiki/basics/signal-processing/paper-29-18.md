{
  "title": "输入含导数的一阶系统函数",
  "description": "中国科学院大学 2021 · 第二题第8小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第8小题

设

\[
\frac{dy(t)}{dt}+by(t)=ax(t)+c\frac{dx(t)}{dt}
\]

（\(a,b,c\) 是具体数值），则该系统的系统函数为（　）。

## 解题过程

\(y'+by=ax+cx'\)，求系统函数。

**第 1 步**　令初始状态为零，将微分项分别乘 \(s\)。

\[
sY+bY=aX+csX
\]

分别提取输入与输出变换，再相除。若 \(c\ne0\)，高频极限为 \(c\)，对应直接通路。

**第 2 步**　零状态变换后 \((s+b)Y=(a+cs)X\)。

**第 3 步**　直接相除还能分成常数和严格真分式，方便看清直接通路及动态项。

## 作答

\[
H(s)=\frac{cs+a}{s+b}=c+\frac{a-bc}{s+b}
\]

若 \(a=bc\)，零状态传递退化为常数 \(c\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-17/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-19/)
