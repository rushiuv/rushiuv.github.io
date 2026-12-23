{
  "title": "差分放大器怎样抑制共同温漂",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 14 页 · 原题 一3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

差分输入级的主要设计目的是什么？在稳定增益、提高输入电阻、抑制温漂、展宽频带中判断。

<div class="solve-flow" aria-label="推导顺序"><span>共同升温</span><span>两端同向漂移</span><span>差分相减</span><span>公共项抵消</span></div>

## 原理与推导

把两支路输出写成有用信号和相同温漂的和。相减时，公共分量抵消。

\[
(v_1+d)-(v_2+d)=v_1-v_2
\]

这要求两个管子匹配且处于近似相同的温度下。实际失配会留下残余漂移。

## 结论与核对

选 C，抑制温漂。差分输出对共模变化不敏感，并不能据此保证带宽或输入电阻必然提高。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 14 页 · 原题 一3 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-02/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-04/)
