{
  "title": "半边谱怎样拼回完整基带",
  "description": "厦门大学 2020 年 · 第6题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(a=\pi/T_s>2\omega_m\)。交替采样后经 \(a<|\omega|<3a\) 单位带通，保留各奇数中心处的半边谱，求从输出 \(y\) 恢复 \(f\) 的系统。

<div class="solve-flow" aria-label="推导顺序"><span>半谱相乘</span><span>左右拼合</span><span>低通补幅</span></div>

## 原理与推导

令 \(v=2y\cos(at)\)，则 \(V(\omega)=Y(\omega-a)+Y(\omega+a)\)。正频基带来自 \(a\) 的右半，负频基带来自 \(-a\) 的左半。每边都只有一份贡献，故本振要乘二。

## 结论与核对

再用增益 \(T_s\) 的低通，截止可取 \(a\)。在原点若考虑离散直流谱线须约定边界半增益，题给连续谱的单点无碍。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-13/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-15/)
