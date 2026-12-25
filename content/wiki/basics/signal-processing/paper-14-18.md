{
  "title": "冲激二阶导数驱动下的右导数",
  "description": "昆明理工大学 2021 · 第二题第8小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第8小题

\[
y''(t)+6y'(t)+8y(t)=f''(t)
\]

\(y(0_-)=1\)，\(y'(0_-)=1\)，\(f(t)=\delta(t)\)，则 \(y'(0_+)=\)＿＿。

## 解题过程

\(y''+6y'+8y=f''\)，

\[
y(0^-)=y'(0^-)=1
\]

\(f=\delta\)。求普通部分的右导数。

**第 1 步**　先将普通初值产生的项和输入冲激导数产生的项放在一起。

\[
(s^2+6s+8)Y=s^2+s+7
\]

长除得到常数项 1，它对应原点冲激。对其余严格真分式逆变换后再求普通部分的右导数。

**第 2 步**　右端有冲激二阶导数，输出必须含单位冲激。

**第 3 步**　单边变换给 \((s^2+6s+8)Y=s^2+s+7\)。

**第 4 步**　长除再分解得

\[
Y=1+\frac{9/2}{s+2}-\frac{19/2}{s+4}
\]

常数 1 对应冲激，正时间只剩指数。

## 作答

\[
y'(0^+)=-9+38=29
\]

汇编给 3，未能满足题面。复核时普通部分跳变 −6，导数跳变 28，使冲激一阶项与零阶项均抵消。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-17/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-19/)
