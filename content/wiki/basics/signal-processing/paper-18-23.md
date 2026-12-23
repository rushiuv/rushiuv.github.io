{
  "title": "实部反变换对应偶分量",
  "description": "清华大学 2022 年 · 第二题第3小题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

实信号含中心零和二的两个正余弦半波，宽二高一。画频谱实部的逆变换。

![实部反变换对应偶分量](/images/signal819/papers/paper-18-23.svg)

<div class="solve-flow" aria-label="推导顺序"><span>时间反射</span><span>两图平均</span><span>中间高两侧半高</span></div>

## 原理与推导

实信号有 \(F^*(\omega)=F(-\omega)\)，所以谱实部对应 \((f(t)+f(-t))/2\)。零中心的半波与镜像重叠，右侧一瓣则分到左右两侧。

## 结论与核对

画三瓣，中心为负二、零、二，高度依次为半、一、半，宽均为二。原信号面积保持不变。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-22/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-24/)
