{
  "title": "两级合成后还需要未来样点吗",
  "description": "福州大学 2021 · 第八题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题第2小题

系统框图如图所示。

\[
y_1(t-2)=x(t)-0.4x(t-1)
\]

\[
y(t)-\tfrac13y(t-1)=y_1(t-2)
\]

求解（1）\(H_1(z)\)、\(H_2(z)\)。（2）判断系统是否为因果系统，并写出收敛域。（3）整个系统的 \(h(n)\)。

![题图](/images/signal819/diagrams/07-22.svg)

**本题各问**　[延迟的是输出时如何求第一级传函](/wiki/basics/signal-processing/paper-07-22/)　·　[第二级传函的延时在分子还是分母](/wiki/basics/signal-processing/paper-07-22b/)　·　**两级合成后还需要未来样点吗**　·　[串联传函该选择哪个收敛环](/wiki/basics/signal-processing/paper-07-23b/)　·　[直通项与指数尾巴](/wiki/basics/signal-processing/paper-07-24/)

## 解题过程

**本问**　两级合成后还需要未来样点吗

\[
y_1[n-2]=x[n]-0.4x[n-1]
\]

\[
y[n]-y[n-1]/3=y_1[n-2]
\]

按向前递推判断总体因果性。

**第 1 步**　固定一个观察时刻，列出输出实际使用的输入时刻集合。只用当前样值是无记忆，只用当前和过去是因果。若存在未来时刻且其系数非零，改变该处输入就可以构造反例。

**第 2 步**　把第一式直接代入第二式，消去超前的中间信号。

**第 3 步**

\[
y[n]=y[n-1]/3+x[n]-0.4x[n-1]
\]

最终只读取当前及上一拍输入和既有的上一拍输出。

## 作答

整体因果，即使第一级单独看需要未来输入，第二级的两拍延时仍将其抵消。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-22b/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-23b/)
