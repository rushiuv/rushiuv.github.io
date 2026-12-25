{
  "title": "整流后出现哪些谱线",
  "description": "国防科技大学 2021 · 第三题第3小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第3小题(2)

一个系统的输入输出关系可以描述为 \(y(t)=|x(t)|\)，若输入信号 \(x(t)=\cos t\)。

（1）分别求输入信号 \(x(t)\) 和输出信号 \(y(t)\) 的直流分量的幅度。

（2）输出信号 \(y(t)\) 含有哪些频率分量？试写出它们的频率。

**本题各问**　[全波整流产生多少直流](/wiki/basics/signal-processing/paper-10-27/)　·　**整流后出现哪些谱线**

## 解题过程

**本问**　整流后出现哪些谱线

输入 \(\cos t\) 经过绝对值系统，求输出频率成分。

**第 1 步**　先比较两个相隔半周期的样值。

\[
|\cos(t+\pi)|=|-\cos t|=|\cos t|
\]

整流把周期减为原来的一半，基波角频率变成 2。再由偶对称性排除正弦项。

**第 2 步**　每平移 \(\pi\)，余弦变号而绝对值相同，所以基角频率变成二。

**第 3 步**　由偶函数余弦展开，正整数 \(k\) 对应的系数为

\[
a_k=\frac4\pi\frac{(-1)^{k+1}}{4k^2-1}
\]

这些系数均非零。

## 作答

包含直流及 \(2,4,6,\ldots\) rad/s，双边谱还含对应负频率，赫兹值为 \(k/\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-27/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-29/)
