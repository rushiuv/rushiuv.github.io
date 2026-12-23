{
  "title": "双边指数标定传函",
  "description": "武汉理工大学 2021 年 · 第八题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

零点零、极点负二和负一。输入双边 \(e^{3t}\)，输出 \(3e^{3t}/20\)。求 \(H,h\)。

<div class="solve-flow" aria-label="推导顺序"><span>指数确定增益</span><span>选右半域</span><span>部分分式</span></div>

## 原理与推导

指数是 LTI 的特征函数，故 \(H(3)=3/20\)。令 \(H=Ks/[(s+1)(s+2)]\)，代入得 \(K=1\)。收敛域必须含三，故选右边响应。

\[
h=(2e^{-2t}-e^{-t})u(t)
\]

## 结论与核对

两项的积分分别为一和负一，验证了原点零点。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-22/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-24/)
