{
  "title": "由零直流增益和瞬时响应确定系统函数",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 32 页 · 原题 五1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果有理系统仅有两个简单极点 −2、−3，输入常数 2 时输出为零，普通冲激响应初值 \(h(0^+)=1\)。求系统函数和收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>确定分母</span><span>直流定零点</span><span>初值定比例</span></div>

## 原理与推导

常数激励检验直流增益，故分子在原点有零点。无直接冲激项时分子次数低于分母，只能为 \(As\)。初值定理给 \(\lim_{s\to\infty}sH(s)=A=1\)。

## 结论与核对

\[
H(s)=\frac{s}{(s+2)(s+3)},\quad\Re s>-2
\]

因果性把收敛域放到最右极点右侧。

---

电子科技大学 2021 · 信号与系统 · 题册第 32 页 · 原题 五1 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-15/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-17/)
