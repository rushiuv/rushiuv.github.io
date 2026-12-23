{
  "title": "乘法器算不算线性系统",
  "description": "西安理工大学 2020 年 · 第6题(a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

调制器输出为 \(y(t)=f(t)s(t)\)。判断线性时，说明载波与输入各自的角色。

<div class="solve-flow" aria-label="推导顺序"><span>固定载波</span><span>输入线性组合</span><span>验证叠加</span><span>区分双输入</span></div>

## 原理与推导

若本振 \(s\) 固定，输入换成 \(af_1+bf_2\)，输出恰为 \(af_1s+bf_2s\)，满足叠加。若同时把两个端口都当作独立输入，两个信号各乘二会令输出乘四，破坏整体齐次性。

## 结论与核对

按固定载波的调制模型，对 \(f\) 线性。对双端口联合输入则为双线性映射。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-09/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-11/)
