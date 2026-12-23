{
  "title": "输入延后时哪部分响应保持原时钟",
  "description": "西安理工大学 2020 年 · 第3题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

同一初态下输入 \(f,2f\) 的全响应分别为 \((2e^{-3t}+\sin2t)u(t)\) 和 \((e^{-3t}+2\sin2t)u(t)\)。初态不变、输入延迟 \(t_0>0\) 后求全响应。

<div class="solve-flow" aria-label="推导顺序"><span>两组相减</span><span>分离初态</span><span>仅平移激励响应</span><span>相加</span></div>

## 原理与推导

两组相减恰好留下一份原输入的零状态响应，即 \((\sin2t-e^{-3t})u(t)\)。从第一组减去它得到 \(3e^{-3t}u(t)\)，这部分由初态激发，不跟着输入走。

## 结论与核对

令 \(v=t-t_0\)，

\[
y_3=3e^{-3t}u(t)+(\sin2v-e^{-3v})u(v)
\]

在输入到达前仍有自然响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-05/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-07/)
