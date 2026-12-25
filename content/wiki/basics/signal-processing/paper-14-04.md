{
  "title": "阶跃卷积的导数可以移到哪一侧",
  "description": "昆明理工大学 2021 · 第一题第4小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第4小题

求下式的值（　）。

\[
\frac d{dt}\left[\varepsilon(t)*\int_{-\infty}^t\varepsilon(\tau)d\tau\right]
\]

**A.** \(\varepsilon(t)\)

**B.** \(t\varepsilon(t)\)

**C.** \(2\varepsilon(t)\)

**D.**

\[
\varepsilon(t)+\delta(t)
\]

## 解题过程

求 \(u(t)\) 与

\[
\int_{-\infty}^tu(\tau)d\tau
\]

 卷积后的导数。

**第 1 步**　先令 \(r(t)=tu(t)\)。利用卷积求导可以只对一个因子求导。

\[
\frac d{dt}(u*r)=u'*r=\delta*r=r
\]

也可对另一因子求导得到两个阶跃的卷积。

**第 2 步**　先积分得斜坡 \(tu(t)\)。

**第 3 步**　卷积的导数可作用在第一个因子，阶跃求导得到单位冲激。

**第 4 步**　冲激与任何合适的信号卷积都会复制该信号。

## 作答

选 B，\(tu(t)\)。直接算卷积得到 \(t^2u(t)/2\)，再求导也一样，零点的冲激权重为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-03/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-05/)
