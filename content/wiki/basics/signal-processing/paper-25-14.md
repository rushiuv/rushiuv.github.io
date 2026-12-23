{
  "title": "三条共用节点的反馈环",
  "description": "西北工业大学 2020 年 · 第三题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

信号流图正向依次通过三拍延时与增益二分之一。第一拍、第二拍及增益后均以正单位权重回到首节点，求 \(H(z)\)。

<div class="solve-flow" aria-label="推导顺序"><span>列首节点</span><span>合并三反馈</span><span>提取末端</span></div>

## 原理与推导

令首节点信号为 \(V\)，\(q=z^{-1}\)。收到的三个回送量为 \(qV,q^2V,q^3V/2\)，所以 \(V=F+(q+q^2+q^3/2)V\)。

\[
H=\frac{q^3/2}{1-q-q^2-q^3/2}
\]

## 结论与核对

各环路共享同一节点，不能再乘环路乘积项。最早第三拍输出，首个系数为半。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-13/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-15/)
