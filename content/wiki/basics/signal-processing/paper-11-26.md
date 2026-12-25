{
  "title": "射频直接采样与复基带采样",
  "description": "海南大学 2021 · 第六题第4小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题第4小题

题六图 1 中，假设 \(f(t)\) 的频谱如题六图 2 所示，其中 \(\omega_0\gg\omega_m\)。

（1）画出 \(f_Q(t)\) 和 \(f_I(t)\) 的频谱。

（2）画出 \(g_Q(t)\) 和 \(g_I(t)\) 的频谱。

（3）画出 \(g(t)=g_I(t)-jg_Q(t)\) 的频谱。

（4）对 \(f(t)\) 进行满足奈奎斯特采样定理的采样和对 \(g(t)\) 进行奈奎斯特采样，有何区别？

原卷注记“原题有误，我们对原题进行了完善。”

![题图](/images/signal819/diagrams/11-21.svg)

**本题各问**　[正弦混频的差谱](/wiki/basics/signal-processing/paper-11-21/)　·　[余弦混频的和谱](/wiki/basics/signal-processing/paper-11-22/)　·　[正交支路低通后剩下什么](/wiki/basics/signal-processing/paper-11-23/)　·　[同相支路低通后剩下什么](/wiki/basics/signal-processing/paper-11-24/)　·　[为什么同相减去虚数倍正交支路](/wiki/basics/signal-processing/paper-11-25/)　·　**射频直接采样与复基带采样**

## 解题过程

**本问**　射频直接采样与复基带采样

实带通信号最高角频率 \(\omega_0+\omega_m\)，下变频后复基带为 \([-\omega_m,\omega_m]\)，比较通常奈奎斯特采样要求。

**第 1 步**　若直接按最高频率采样，实信号的角频率下限是 \(2(\omega_0+\omega_m)\)。若先把中心移到零并分成两路正交分量，各支路只需覆盖基带最高角频率 \(\omega_m\)。比较时须注明是单路还是两路合计。

**第 2 步**　直接按最高频率作低通型采样，复制间距至少为 \(2(\omega_0+\omega_m)\)。

**第 3 步**　基带频谱总宽只有 \(2\omega_m\)，所以每支 I、Q 通道按 \(2\omega_m\) 的角采样频率即可达到理论边界。

## 作答

每个复样本含两个实数，比较吞吐量要计两路。直接带通欠采样还需另检验谱副本不相交，不能任意降低射频采样率。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-25/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-27/)
