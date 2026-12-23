{
  "title": "一个延迟减法消除无限次回声",
  "description": "中国海洋大学 2021 年 · 第八题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

礼堂冲激响应为 \(h(t)=\sum_{k=0}^\infty e^{-kT}\delta(t-kT)\)，\(T>0\)。求恢复原声的后处理频响。

<div class="solve-flow" aria-label="推导顺序"><span>复制录音</span><span>延迟并衰减</span><span>相减抵消</span></div>

## 原理与推导

每次回声比上次多一段延时和一次衰减。令 \(q=e^{-T}e^{-j\omega T}\)，则 \(|q|<1\)，全部响应相加为 \(H=1/(1-q)\)。级联逆系统应满足 \(GH=1\)。

\[
G(j\omega)=1-e^{-T}e^{-j\omega T}
\]

## 结论与核对

把录音减去其延迟 \(T\) 且衰减 \(e^{-T}\) 的副本，即 \(x(t)=y(t)-e^{-T}y(t-T)\)。逐项对齐后只剩直达声，依赖回声严格等间距、等比例。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-17/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)
