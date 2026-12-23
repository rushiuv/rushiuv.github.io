{
  "title": "负下标脉冲能否进入求和窗",
  "description": "长安大学 2021 年 · 第二题第8小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\sum_{k=0}^{\infty}(2k+5)\delta[k+3]\)。

<div class="solve-flow" aria-label="推导顺序"><span>定位负三</span><span>下限为零</span><span>无贡献</span></div>

## 原理与推导

单位样值的唯一支撑满足 \(k+3=0\)，即负三拍。求和从第零拍起，所有被累加项的脉冲因子都是零。

## 结论与核对

结果为零。只有下限扩展到负三或更早，才会取到权重负一。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-17/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-19/)
