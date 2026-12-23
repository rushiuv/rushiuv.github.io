{
  "title": "周期余弦和属于能量还是功率信号",
  "description": "华南理工大学 2021 年 · 第一题第2小题（3）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(x[n]=\cos(9\pi n/5)+\cos(3\pi n/4)\) 的能量或功率类型。

<div class="solve-flow" aria-label="推导顺序"><span>一周期求均方</span><span>交叉项消失</span><span>功率为一</span></div>

## 原理与推导

取四十拍公共周期。两频率对应不同且非共轭的整数频点，交叉项的周期平均为零。每个余弦平方的平均值是二分之一。

\[
P=\frac1{40}\sum_{n=0}^{39}x^2[n]=1
\]

## 结论与核对

属于功率信号。每周期贡献四十单位能量，周期不断重复，总能量发散。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-02b/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-03/)
