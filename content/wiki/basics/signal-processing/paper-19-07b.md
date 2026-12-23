{
  "title": "两种反馈接法的冲激响应",
  "description": "厦门大学 2020 年 · 第3题(1)（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两级积分器输出为 \(v,w\)，\(y=w-v\)。首端反馈负三倍 \(v\) 与负二倍 \(w\)，按此接法求冲激响应，并比较后一反馈改取 \(y\) 时的结果。

<div class="solve-flow" aria-label="推导顺序"><span>分解极点</span><span>选右边响应</span><span>比较反馈取点</span></div>

## 原理与推导

由 \(sv=f-3v-2w,sw=v\) 得 \(H=(1-s)/[(s+1)(s+2)]\)，简单极点留数为二、负三。

\[
h(t)=(2e^{-t}-3e^{-2t})u(t)
\]

## 结论与核对

若负二支路接总输出，则分母为 \(s^2+s+2\)。设 \(b=\sqrt7/2\)，配方得 \(h=e^{-t/2}[-\cos(bt)+3\sin(bt)/\sqrt7]u(t)\)。两者右初值均为负一。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-07/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-08/)
