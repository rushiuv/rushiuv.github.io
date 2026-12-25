{
  "title": "初态和输入都减半时如何快速缩放",
  "description": "西安理工大学 2020 · 第3题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第3题(2)

一线性时不变系统，在相同的初始条件下，激励为 \(f(t)\) 时，其全响应为

\[
y_1(t)=(2e^{-3t}+\sin2t)\varepsilon(t)
\]

激励为 \(2f(t)\) 时，其全响应为

\[
y_2(t)=(e^{-3t}+2\sin2t)\varepsilon(t)
\]

求

（1）初始条件不变，激励为 \(f(t-t_0)\) 时的全响应 \(y_3(t)\)，\(t_0\) 为大于零的实常数。

（2）初始条件减小为原来的 0.5 倍，激励为 \(0.5f(t)\) 时的全响应 \(y_4(t)\)。

**本题各问**　[输入延后时哪部分响应保持原时钟](/wiki/basics/signal-processing/paper-23-06/)　·　**初态和输入都减半时如何快速缩放**

## 解题过程

**本问**　初态和输入都减半时如何快速缩放

线性系统在初态 \(x_0\) 和激励 \(f\) 下产生

\[
(2e^{-3t}+\sin2t)u(t)
\]

初态与激励同时减半，求全响应。

**第 1 步**　若保持初始状态不变，第二次试验只把激励加倍，则

\[
y_f=y_{\rm zi}+y_{\rm zs},\quad y_{2f}=y_{\rm zi}+2y_{\rm zs}
\]

相减只能分离出外部输入的贡献。后续改变输入时刻时，初态对应的时间原点仍需沿用原约定。

**第 2 步**　全响应由零输入和零状态两部分相加。

**第 3 步**　前者对初态线性，后者对输入线性。

**第 4 步**　当这两个独立部分都乘同一系数时，可以对原全响应整体乘该系数。

## 作答

\[
y_4=(e^{-3t}+\tfrac12\sin2t)u(t)
\]

若只减半输入，则不能对完整波形这样处理。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-06/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-08/)
