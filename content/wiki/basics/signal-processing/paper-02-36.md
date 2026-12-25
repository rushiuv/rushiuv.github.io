{
  "title": "平面波磁场的叉乘方向",
  "description": "北京航空航天大学 2021 · 第十题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第十题第2小题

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

**本题各问**　[由平面波相量读方向、频率和极化](/wiki/basics/signal-processing/paper-02-35/)　·　**平面波磁场的叉乘方向**　·　[从复相量恢复瞬时电磁场](/wiki/basics/signal-processing/paper-02-37/)

## 解题过程

**本问**　平面波磁场的叉乘方向

介质

\[
\epsilon_r=3,\mu_r=1
\]

沿正 z 传播，电场

\[
10(1,2j,0)e^{-j2\pi z}
\]

 V/m。求波阻抗与磁场相量。

**第 1 步**　先把相量与

\[
e^{j(\omega t-\beta z)}
\]

 对比。题中相位常数为每米 \(2\pi\) 弧度，故波长为 1 米。介质的两个基本参数为

\[
v=\frac{c}{\sqrt{\epsilon_r\mu_r}},\qquad\eta=\eta_0\sqrt{\mu_r/\epsilon_r}
\]

速度用于求频率，波阻抗用于求磁场和功率。

**第 2 步**　波阻抗为介质磁导率与介电常数之比的平方根。

**第 3 步**

\[
\eta=\eta_0/\sqrt3\approx217.7\,\Omega
\]

磁场由传播单位向量叉乘电场再除以波阻抗得到。

**第 4 步**　正 z 叉乘正 x 指向正 y，正 z 叉乘正 y 则指向负 x。

## 作答

\[
\mathbf H=\frac{10}{\eta}(-2j,1,0)e^{-j2\pi z}\ \mathrm{A/m}
\]

电场与磁场的瞬时叉乘沿正 z，反过来叉乘会使符号整体翻转。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-35/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-37/)
