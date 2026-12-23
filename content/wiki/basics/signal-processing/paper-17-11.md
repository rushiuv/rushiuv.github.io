{
  "title": "奇频谱对应什么时间对称性",
  "description": "南京大学 2021 年 · 第二题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

若 \(F(j\omega)\) 为奇函数，\(f(t)\) 是否一定为奇函数？

<div class="solve-flow" aria-label="推导顺序"><span>时间反转</span><span>谱取负</span><span>唯一性</span></div>

## 原理与推导

时间反转的谱为 \(F(-j\omega)\)，由奇性等于 \(-F(j\omega)\)，与 \(-f(t)\) 的谱相同。利用傅里叶变换唯一性得到结论。

## 结论与核对

成立。在普通可积函数框架中等式按几乎处处理解，孤立点赋值不由频谱决定。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-10/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-12/)
