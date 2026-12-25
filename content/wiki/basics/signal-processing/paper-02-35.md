{
  "title": "由平面波相量读方向、频率和极化",
  "description": "北京航空航天大学 2021 · 第十题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第十题第1小题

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

**本题各问**　**由平面波相量读方向、频率和极化**　·　[平面波磁场的叉乘方向](/wiki/basics/signal-processing/paper-02-36/)　·　[从复相量恢复瞬时电磁场](/wiki/basics/signal-processing/paper-02-37/)

## 解题过程

**本问**　由平面波相量读方向、频率和极化

无损介质

\[
\epsilon_r=3,\mu_r=1
\]

电场相量为

\[
10(1,2j,0)e^{-j2\pi z}
\]

 V/m，取正时间指数。求速度、方向、频率与极化。

**第 1 步**　先把相量与

\[
e^{j(\omega t-\beta z)}
\]

 对比。题中相位常数为每米 \(2\pi\) 弧度，故波长为 1 米。介质的两个基本参数为

\[
v=\frac{c}{\sqrt{\epsilon_r\mu_r}},\qquad\eta=\eta_0\sqrt{\mu_r/\epsilon_r}
\]

速度用于求频率，波阻抗用于求磁场和功率。

**第 2 步**　相位 \(\omega t-2\pi z\) 保持不变时，时间增加则位置向正 z 变化。

**第 3 步**　波数为 \(2\pi\) rad/m，波长恰好 1 m。

**第 4 步**　介质速度为 \(c/\sqrt3\)，频率等于速度除以波长。

## 作答

速度约 \(1.732\times10^8\) m/s，频率约 173.2 MHz。两分量相差四分之一周期，长轴沿 y，轴比 2。固定原点观察，电场从正 x 转向负 y，按沿传播方向观察顺时针为右旋的约定为左旋椭圆。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-34/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-36/)
