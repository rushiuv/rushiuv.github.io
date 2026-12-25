{
  "title": "从复相量恢复瞬时电磁场",
  "description": "北京航空航天大学 2021 · 第十题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第十题第3小题

在相对介电常数 \(\varepsilon_r=3\) 和相对磁导率 \(\mu_r=1\) 的均匀介质中，正弦均匀平面波的电场为

\[
\widetilde{\mathbf E}=10(\hat x+2j\hat y)e^{-j2\pi z}\ \mathrm{V/m}
\]

试求下列各量。

① 该电磁波的传播速度、传播方向、频率和极化。

② 该电磁波的波阻抗及磁场。

③ 瞬时电场和瞬时磁场（自由空间光速近似为

\[
c=3\times10^8\,\mathrm{m/s}
\]

）。

**本题各问**　[由平面波相量读方向、频率和极化](/wiki/basics/signal-processing/paper-02-35/)　·　[平面波磁场的叉乘方向](/wiki/basics/signal-processing/paper-02-36/)　·　**从复相量恢复瞬时电磁场**

## 解题过程

**本问**　从复相量恢复瞬时电磁场

介质

\[
\epsilon_r=3,\mu_r=1
\]

正 z 传播的峰值电场相量是

\[
10(1,2j,0)e^{-j2\pi z}
\]

 V/m。求瞬时电场和磁场。

**第 1 步**　先把相量与

\[
e^{j(\omega t-\beta z)}
\]

 对比。题中相位常数为每米 \(2\pi\) 弧度，故波长为 1 米。介质的两个基本参数为

\[
v=\frac{c}{\sqrt{\epsilon_r\mu_r}},\qquad\eta=\eta_0\sqrt{\mu_r/\epsilon_r}
\]

速度用于求频率，波阻抗用于求磁场和功率。

**第 2 步**　设

\[
\theta=2\pi(ct/\sqrt3-z)
\]

\(\eta=120\pi/\sqrt3\) Ω。

**第 3 步**　各向量分量乘时间因子后取实部，\(j\) 使余弦超前四分之一周期，所以对应负正弦。

**第 4 步**

\[
\mathbf E=10(\cos\theta,-2\sin\theta,0)\ \mathrm{V/m}
\]

## 作答

由正 z 方向叉乘得

\[
\mathbf H=\frac{10}\eta(2\sin\theta,\cos\theta,0)\ \mathrm{A/m}
\]

点乘恒为零。峰值相量转瞬时值无需额外乘根号二。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-36/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-38/)
