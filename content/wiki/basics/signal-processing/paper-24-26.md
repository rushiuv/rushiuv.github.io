{
  "title": "混频前的基带矩形",
  "description": "西安邮电大学 2021 年 · 第四题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(f(t)=\sin t/(\pi t)\)，求频谱并描述图形。

<div class="solve-flow" aria-label="推导顺序"><span>单位矩形</span><span>对称指数积分</span><span>匹配原波形</span></div>

## 原理与推导

直接对 \([-1,1]\) 的单位矩形作逆变换，积分结果 \((e^{jt}-e^{-jt})/(2\pi jt)\)，恰好得到题设信号。

## 结论与核对

\(F\) 在 \(|\omega|<1\) 为一，带外零。原点波形值 \(1/\pi\) 可由矩形面积核对。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-25/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-27/)
