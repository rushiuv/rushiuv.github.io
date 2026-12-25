{
  "title": "倒推两拍历史",
  "description": "西北工业大学 2020 · 第一题第8小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第8小题

已知 \(y(0)=0\)，\(y(1)=2\)，

\[
y(k)+3y(k-1)+2y(k-2)=2^ku(k)
\]

求初始状态。

## 解题过程

\[
y[k]+3y[k-1]+2y[k-2]=2^ku[k]
\]

\[
y[0]=0,y[1]=2
\]

求初始历史。

**第 1 步**　先取 \(k=1\)，因为这时只含一个未知历史值。

\[
2+3\cdot0+2y[-1]=2
\]

可得 \(y[-1]=0\)。再取 \(k=0\)，剩余方程是 \(2y[-2]=1\)。

**第 2 步**　先取一号，得 \(2+0+2y[-1]=2\)，所以 \(y[-1]=0\)。

**第 3 步**　再取零号，利用已解值可得 \(2y[-2]=1\)。

**第 4 步**

\[
y[-1]=0,\qquad y[-2]=1/2
\]

## 作答

先使用包含一个未知量的方程，再沿时间逆向消元。零号输入为一而非零。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-07/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-09/)
