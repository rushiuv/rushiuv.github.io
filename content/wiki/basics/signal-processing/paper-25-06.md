{
  "title": "有限长前级接两个积分支路",
  "description": "西北工业大学 2020 · 第一题第6小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第6小题

系统如图所示。已知

\[
h_1(k)=4(\frac12)^k[u(k)-u(k-3)]
\]

\[
h_2(k)=h_3(k)=u(k)
\]

\(h_4(k)=\delta(k-1)\)，求 \(h(k)\) 的表达式。

![题图](/images/signal819/diagrams/25-06.svg)

## 解题过程

\[
h_1=4(1/2)^k(u[k]-u[k-3])
\]

 后分两支，一支 \(u[k]\)，另一支为 \(u[k]\) 串 \(\delta[k-1]\)，末端相加，求总响应。

**第 1 步**　前级的三个非零样值是 4、2、1。第一路累计后为 4、6、7、7，第二路延迟一拍后为 0、4、6、7。两路同拍相加，尾部两者都保持 7。

**第 2 步**　第一段只有四、二、一三个样点。

**第 3 步**　并联部分为 \(u[k]+u[k-1]\)，与前三点卷积等于按权重平移阶跃对。

**第 4 步**

\[
\begin{aligned}&h[k]=4u[k]+6u[k-1]\\&\quad +3u[k-2]+u[k-3]\end{aligned}
\]

## 作答

输出依次为四、十、十三、十四，此后固定十四，等于前级系数和七乘两路。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-05/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-07/)
