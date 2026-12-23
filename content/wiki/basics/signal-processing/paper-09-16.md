{
  "title": "反对称谱线对应的虚正弦",
  "description": "广州大学 2021 年 · 第二题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\delta(\omega+\pi)-\delta(\omega-\pi)\) 对应的时域信号。

<div class="solve-flow" aria-label="推导顺序"><span>两条冲激</span><span>分别抽取指数</span><span>负虚正弦</span></div>

## 原理与推导

逆变换时负频率抽得 \(e^{-j\pi t}\)，正频率抽得 \(e^{j\pi t}\)，后者前有负号。

\[
f(t)=\frac{e^{-j\pi t}-e^{j\pi t}}{2\pi}=-\frac j\pi\sin(\pi t).
\]

## 结论与核对

频域为实奇，时域为纯虚奇。两冲激位置调换将导致整体反号。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-15/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-17/)
