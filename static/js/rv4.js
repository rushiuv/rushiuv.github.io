const cycles=[[[0, null, null, null], 0, 0, 0, "00"], [[4, 0, null, null], 0, 0, 0, "00"], [[8, 4, 0, null], 0, 0, 0, "00"], [[12, 8, 4, 0], 0, 0, 0, "00"], [[16, 12, 8, 4], 0, 0, 0, "00"], [[20, 16, 12, 8], 0, 0, 0, "00"], [[24, 20, 16, 12], 0, 1, 0, "00"], [[8, null, null, 16], 0, 0, 0, "00"], [[12, 8, null, null], 0, 0, 0, "00"], [[16, 12, 8, null], 0, 0, 0, "00"], [[20, 16, 12, 8], 0, 0, 0, "00"], [[24, 20, 16, 12], 0, 1, 0, "00"], [[8, null, null, 16], 0, 0, 0, "00"], [[12, 8, null, null], 0, 0, 0, "00"], [[16, 12, 8, null], 0, 0, 0, "00"], [[20, 16, 12, 8], 0, 0, 0, "00"], [[24, 20, 16, 12], 0, 1, 0, "00"], [[8, null, null, 16], 0, 0, 0, "00"], [[12, 8, null, null], 0, 0, 0, "00"], [[16, 12, 8, null], 0, 0, 0, "00"], [[20, 16, 12, 8], 0, 0, 0, "00"], [[24, 20, 16, 12], 0, 1, 0, "00"], [[8, null, null, 16], 0, 0, 0, "00"], [[12, 8, null, null], 0, 0, 0, "00"], [[16, 12, 8, null], 0, 0, 0, "00"], [[20, 16, 12, 8], 0, 0, 0, "00"], [[24, 20, 16, 12], 0, 0, 0, "00"], [[28, 24, 20, 16], 0, 0, 0, "00"], [[32, 28, 24, 20], 0, 0, 1, "00"], [[36, 32, 28, 24], 1, 0, 0, "00"], [[36, 32, null, 28], 0, 0, 0, "00"], [[40, 36, 32, null], 0, 0, 0, "00"], [[44, 40, 36, 32], 0, 0, 0, "00"], [[48, 44, 40, 36], 0, 1, 1, "00"], [[40, null, null, 40], 0, 0, 0, "12"], [[44, 40, null, null], 0, 0, 0, "12"], [[48, 44, 40, null], 0, 1, 0, "12"], [[40, null, null, 40], 0, 0, 0, "12"], [[44, 40, null, null], 0, 0, 0, "12"], [[48, 44, 40, null], 0, 1, 0, "12"], [[40, null, null, 40], 0, 0, 0, "12"], [[44, 40, null, null], 0, 0, 0, "12"], [[48, 44, 40, null], 0, 1, 0, "12"], [[40, null, null, 40], 0, 0, 0, "12"], [[44, 40, null, null], 0, 0, 0, "12"]];
const rom=[["00500093", "ADDI x1 x0 5"], ["00000113", "ADDI x2 x0 0"], ["00110133", "ADD x2 x2 x1"], ["fff08093", "ADDI x1 x1 -1"], ["fe009ce3", "BNE x1 x0 -8"], ["00202023", "SW x2 0 x0"], ["00002183", "LW x3 0 x0"], ["10402203", "LW x4 260 x0"], ["004182b3", "ADD x5 x3 x4"], ["10502023", "SW x5 256 x0"], ["0000006f", "JAL x0 0"]];
for(const lab of document.querySelectorAll('.rv-lab[data-cycle]')){
  const input=lab.querySelector('input');
  function draw(){
    const n=Number(input.value), [stages,stall,jump,store,pins]=cycles[n-1];
    lab.querySelector('output').textContent='第 '+n+' 拍';
    lab.querySelectorAll('.rv-grid div').forEach((node,k)=>{
      const pc=stages[k];
      node.classList.toggle('empty',pc===null);
      node.querySelector('b').textContent=pc===null?'气泡':rom[pc/4]?.[1].split(' ')[0]||'未定义';
      node.querySelector('small').textContent=pc===null?'—':'PC '+pc;
    });
    const notes=[];
    if(stall)notes.push('加载等待，保留 IF 和 ID');
    if(jump)notes.push('跳转，丢弃 IF 和 ID');
    if(store)notes.push(stages[3]===36?'本沿写 GPIO':'本沿写 RAM');
    if(n===31)notes.push('加载数据送回 ID，EX 是气泡');
    if(n===27)notes.push('x1 已减到零，不跳转');
    if(!notes.length)notes.push('顺序推进');
    lab.querySelector('.note').textContent=notes.join('，')+'。沿前 GPIO = 0x'+pins;
  }
  input.addEventListener('input',draw);
  lab.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{input.value=Number(input.value)+(i?1:-1);draw()});
  draw();
}
for(const lab of document.querySelectorAll('.rv-bits')){
  const s=lab.querySelector('select');
  rom.forEach(([hex,t],i)=>s.add(new Option(i*4+'  '+hex+'  '+t,i)));
  s.value=lab.dataset.row;
  function show(){
    const [hex,t]=rom[s.value],op=t.split(' ')[0];
    const parts={ADD:[7,5,5,3,5,7],SW:[7,5,5,3,5,7],BNE:[1,6,5,5,3,4,1,7],JAL:[1,10,1,8,5,7]};
    const labels={ADD:'funct7 rs2 rs1 f3 rd op',SW:'imm11:5 rs2 rs1 f3 imm4:0 op',BNE:'imm12 imm10:5 rs2 rs1 f3 imm4:1 imm11 op',JAL:'imm20 imm10:1 imm11 imm19:12 rd op'};
    let bits=parseInt(hex,16).toString(2).padStart(32,'0'),at=0;
    const fields=(labels[op]||'imm11:0 rs1 f3 rd op').split(' ');
    lab.querySelector('.rv-bit').innerHTML=(parts[op]||[12,5,3,5,7]).map((w,i)=>{
      const v=bits.slice(at,at+w);at+=w;return '<b><small>'+fields[i]+'</small>'+v+'</b>';
    }).join('');
  }
  s.onchange=show;show();
}
