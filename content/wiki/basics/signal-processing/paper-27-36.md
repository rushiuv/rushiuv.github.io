{
  "title": "用两个冲激直接合成响应",
  "description": "长安大学 2021 年 · 第四题第4小题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H=z(z-0.65)/[(z-0.3)(z-0.5)]\)，输入 \(\delta[k]-2\delta[k-1]\)，求零状态输出。

![用两个冲激直接合成响应](/images/signal819/papers/paper-27-36.svg)

<div class="solve-flow" aria-label="推导顺序"><span>拆成两次冲激</span><span>平移响应</span><span>加权相加</span></div>

## 原理与推导

部分分式反变换给出 \(h[k]=(1.75\cdot0.3^k-0.75\cdot0.5^k)u[k]\)。第二个冲激晚一拍且权重为负二，所以把单位响应整条移一拍再按权重相加。

## 结论与核对

\[
y[k]=h[k]-2h[k-1]
\]

验算 \(y[0]=1,y[1]=0.15-2=-1.85\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-35/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-37/)
