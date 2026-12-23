{
  "title": "用冲激响应判因果的适用前提",
  "description": "中国科学院大学 2021 年 · 第三题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断因果系统是否等价于 \(t<0\) 时 \(h(t)=0\)。

<div class="solve-flow" aria-label="推导顺序"><span>观察卷积延迟</span><span>排除未来输入</span><span>限定系统类型</span></div>

## 原理与推导

在线性时不变系统中，负延迟的冲激响应会在卷积时读取未来输入，故必须为零。反过来只要负延迟无贡献，当前输出就不需要未来值。

## 结论与核对

在本卷 LTI 语境下正确。对一般时变或非线性系统，应直接比较具有相同过去的输入，单个冲激响应未必足够。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-18/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-20/)
