{
  "title": "由指数实验反演冲激响应",
  "description": "武汉理工大学 2021 年 · 第八题(1)（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统零点零、极点负二和负一。输入双边 \(e^{3t}\) 得输出 \(3e^{3t}/20\)。求 \(h\)。

<div class="solve-flow" aria-label="推导顺序"><span>确定增益</span><span>选外侧半平面</span><span>两指数相减</span></div>

## 原理与推导

由 \(H(3)=3/20\) 确定 \(H=s/[(s+1)(s+2)]\)。实验说明卷积在指数参数三处存在，两个极点均位于其左侧，应选右边指数。将传函拆成 \(2/(s+2)-1/(s+1)\)。

\[
h=(2e^{-2t}-e^{-t})u(t)
\]

## 结论与核对

两项积分分别为一和负一，总和为零，符合原点零点要求。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-23/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-24/)
