{
  "title": "乙类推挽为何省静态功耗",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 一5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

比较甲类功率级与乙类推挽，主要优势是效率、无交越失真，还是可以省掉耦合大电容？

<div class="solve-flow" aria-label="推导顺序"><span>半周轮流导通</span><span>减少静态损耗</span><span>提高效率</span></div>

## 原理与推导

甲类器件整周期导通，无信号时也消耗明显的偏置功率。理想乙类由两只器件分担正负半周，静态电流接近零。正弦满幅时理想效率上限为 

\[
\eta_{\max}=\pi/4\approx78.5\%
\]

## 结论与核对

选 C，效率高。交越点恰好是乙类容易失真的位置。是否需要耦合电容还取决于供电和输出结构。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 一5 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-04/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-06/)
