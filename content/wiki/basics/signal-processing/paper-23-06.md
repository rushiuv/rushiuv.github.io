{
  "title": "输入延后时哪部分响应保持原时钟",
  "description": "西安理工大学 2020 · 第3题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第3题(1)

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

**本题各问**　**输入延后时哪部分响应保持原时钟**　·　[初态和输入都减半时如何快速缩放](/wiki/basics/signal-processing/paper-23-07/)

## 解题过程

**本问**　输入延后时哪部分响应保持原时钟

同一初态下输入 \(f,2f\) 的全响应分别为

\[
(2e^{-3t}+\sin2t)u(t)
\]

 和

\[
(e^{-3t}+2\sin2t)u(t)
\]

初态不变、输入延迟 \(t_0>0\) 后求全响应。

**第 1 步**　若保持初始状态不变，第二次试验只把激励加倍，则

\[
y_f=y_{\rm zi}+y_{\rm zs},\quad y_{2f}=y_{\rm zi}+2y_{\rm zs}
\]

相减只能分离出外部输入的贡献。后续改变输入时刻时，初态对应的时间原点仍需沿用原约定。

**第 2 步**　两组相减恰好留下一份原输入的零状态响应，即 \((\sin2t-e^{-3t})u(t)\)。

**第 3 步**　从第一组减去它得到 \(3e^{-3t}u(t)\)，这部分由初态激发，不跟着输入走。

## 作答

令 \(v=t-t_0\)，

\[
y_3=3e^{-3t}u(t)+(\sin2v-e^{-3v})u(v)
\]

在输入到达前仍有自然响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-05/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-07/)
