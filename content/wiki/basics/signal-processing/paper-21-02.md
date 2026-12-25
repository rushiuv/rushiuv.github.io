{
  "title": "梯形波反向压缩",
  "description": "天津大学 2021 · 第一题第1小题(2) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第1小题(2)

（1）画出函数

\[
f_1(t)=\varepsilon(t^2-1)
\]

 的波形图。

（2）信号 \(f(t)\) 波形如图 1 所示，画出 \(2f(1-2t)\) 的波形图。

![题图](/images/signal819/diagrams/21-01.svg)

**本题各问**　[二次式送入阶跃](/wiki/basics/signal-processing/paper-21-01/)　·　**梯形波反向压缩**

## 解题过程

**本问**　梯形波反向压缩

原波在负二至负一、零至一为一，在负一至零、一至二线性降至零，其余零。画 \(2f(1-2t)\)。

**第 1 步**　先在原波形标出五个断点 −2、−1、0、1、2。若新自变量为 \(at+b\)，原断点 \(v\) 映到 \(t=(v-b)/a\)。负的伸缩系数会颠倒断点顺序，外面的倍数只改变纵坐标。

**第 2 步**　原横坐标 \(v\) 对应 \(t=(1-v)/2\)，所以从右往左读原断点二、一、零、负一、负二，得到负半、零、半、一、一点五。

**第 3 步**　幅度另乘二。

![梯形波反向压缩](/images/signal819/papers/paper-21-02.svg)

## 作答

负半至零升到二，零至半保持二，半处落零，再到一升至二，一至一点五保持二后回零。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-01/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-03/)
