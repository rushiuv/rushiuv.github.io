{
  "title": "两个离散余弦的最小公周期",
  "description": "昆明理工大学 2021 · 第一题第1小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第1小题

下列序列的周期是（　）。

\[
f(k)=\cos(\tfrac{3\pi}4k+\tfrac\pi4)+\cos(\tfrac\pi3k+\tfrac\pi6)
\]

**A.** 12

**B.** 24

**C.** 36

**D.** 48

## 解题过程

求

\[
\cos(3\pi k/4+\pi/4)+\cos(\pi k/3+\pi/6)
\]

 的基本周期。

**第 1 步**　对每个分量令相位增量为整圈。

\[
3\pi N_1/4=2m\pi,\qquad\pi N_2/3=2n\pi
\]

最小拍数分别是 8 和 6，两者共同回到初相需 24 拍。

**第 2 步**　第一项每拍转 \(3/8\) 圈，第二项每拍转 \(1/6\) 圈。

**第 3 步**　两分数均约到最简，故各自最少需要 8 拍和 6 拍回到原位。

**第 4 步**　初相不改变每拍前进的角度。

## 作答

选 B，最小公倍数为 24。两条不同频率的谐波没有抵消，不能进一步缩短。

---

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-02/)
