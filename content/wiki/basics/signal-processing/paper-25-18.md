{
  "title": "含直通与一拍输出的反馈系统",
  "description": "西北工业大学 2020 年 · 第五题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

信号流图中首节点 \(v\) 接收输入及一拍、两拍延迟反馈，权重负零点八、正零点二。输出为当前节点加上一拍节点。求传函。

<div class="solve-flow" aria-label="推导顺序"><span>首节点反馈</span><span>两抽头相加</span><span>消去公共因子</span></div>

## 原理与推导

令 \(q=z^{-1}\)，则 \(V=F-0.8qV+0.2q^2V\) 且 \(Y=(1+q)V\)。联立得到

\[
H=\frac{1+q}{1+0.8q-0.2q^2}=\frac1{1-0.2q}
\]

## 结论与核对

分母含 \((1+q)\) 因子，与分子约消。原实现内部仍有交替模态，不能由约简式推断全部内部行为。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-17/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-19/)
