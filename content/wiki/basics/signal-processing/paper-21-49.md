{
  "title": "学硕卷的正负频相移合成",
  "description": "天津大学 2021 年 · 第七题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x\) 限带于 \(|\omega|<\pi/4\)，每四秒冲激采样。单位带通仅留 \(\pm2\pi\) 周围各半宽 \(\pi/4\) 的副本，正带相位 \(-\pi/2\)，负带相反，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>四秒采样</span><span>选择两份谱</span><span>相反相移</span><span>正弦调制</span></div>

## 原理与推导

副本间隔 \(\pi/2\)，每份乘四分之一。带通选出正负第四份，分别乘负虚单位和正虚单位。逆变换为 \(x(t)[-je^{j2\pi t}+je^{-j2\pi t}]/4\)。

## 结论与核对

\[
y(t)=\tfrac12x(t)\sin(2\pi t).
\]

 反过来交换相位符号会得到整体负号。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-48/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-50/)
