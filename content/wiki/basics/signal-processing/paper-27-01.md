{
  "title": "固定差分也能时不变",
  "description": "长安大学 2021 · 第一题第1小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第1小题

某系统的输入 \(f(t)\) 和输出 \(y(t)\) 的关系如下，则系统为线性时不变的是（　）。

**A.** \(2y(t)+3y(t)=f(-t)\)

**B.**

\[
y(t)+3y(t)+2y(t)=2f(t)
\]

**C.**

\[
y(k)+y(k-1)+y(k-2)=f(k-1)
\]

**D.** \(y(t)+4y(k-1)=-|f(k)|\)

## 解题过程

比较含时间反转的 A、同一时间输出线性求和的 B、

\[
y[k]+y[k-1]+y[k-2]=f[k-1]
\]

 的 C 和含绝对值的 D，找 LTI 系统。

**第 1 步**　对 C 的差分关系作统一平移。

\[
\begin{aligned}&y[k-m]+y[k-m-1]+y[k-m-2]\\&\quad =f[k-m-1]\end{aligned}
\]

系数没有随时间改变。对 B 则先合并同类项，再检查是不是常数倍输入。

**第 2 步**　反转使延迟方向改变，绝对值破坏齐次性。

**第 3 步**　B 按印刷式为常数倍映射。

**第 4 步**　C 在初始静止的常系数实现下，若输入输出同移 \(m\) 拍，原式所有下标统一减 \(m\)，关系仍成立。

## 作答

汇编选 B，但按可见题面 B 与 C 均可。延迟依赖历史样本不等于系统时变。

---

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-02/)
