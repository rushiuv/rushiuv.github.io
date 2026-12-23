{
  "title": "通过抽样函数低通后还剩几条谱线",
  "description": "西南交通大学 2021 年 · 第三题第4小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入角频率 \(0,\pm1,\pm3\) 的冲激面积分别为 6、3、5。\(h_1(t)=4\operatorname{Sa}(2t)\)，\(\operatorname{Sa}(v)=\sin v/v\)，画输出频谱并求时域波形。

![通过抽样函数低通后还剩几条谱线](/images/signal819/papers/paper-26-20.svg)

<div class="solve-flow" aria-label="推导顺序"><span>归一化低通核</span><span>剔除带外谱线</span><span>读面积</span><span>反演</span></div>

## 原理与推导

\(4\operatorname{Sa}(2t)=2\pi\sin(2t)/(\pi t)\)，故通带 \(|\omega|<2\) 内增益为 \(2\pi\)。去掉正负 3，两条正负 1 的面积各为 \(6\pi\)，原点面积 \(12\pi\)。

## 结论与核对

反演得 \(y_1(t)=6+6\cos t\)。若把增益多乘二，幅度就会翻倍，直接按标准低通核归一化可排除这一误差。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-19/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-21/)
