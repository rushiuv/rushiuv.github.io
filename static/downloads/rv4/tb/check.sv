`timescale 1ns/1ps
module check;
    logic clk = 0, rst = 1;
    always #5 clk = ~clk;
    logic [31:0] pc, insn, addr, data, rdata;
    logic [7:0] gpio;
    logic store, trap;
    logic [31:0] code [0:63];
    assign insn = pc < 256 ? code[pc[7:2]] : 0;
    core cpu(clk,rst,pc,insn,store,addr,data,rdata,trap);
    io_ram bus(clk,rst,store,addr,data,8'd3,gpio,rdata);
    integer file, cases, n, count, i, cycles, retired, j, rc;
    integer seen[1:12];
    integer stall_a, stall_b, bypass_a, bypass_b, redirects, fall, drop0;
    integer load_checks, taken_eq, taken_ne, skip_eq, skip_ne;
    logic expect_wait;
    logic [31:0] epc, eop, ewe, erd, ewd, esw, eaddr, edata, egpio;
    initial begin
        if ($test$plusargs("wave")) begin
            $dumpfile("tests.vcd");
            $dumpvars(0,check);
        end
        file = $fopen("vectors.txt","r");
        if (!file || $fscanf(file,"%d",cases)!=1) $fatal(1,"vectors missing");
        load_checks=0; taken_eq=0; taken_ne=0; skip_eq=0; skip_ne=0;
        retired=0; stall_a=0; stall_b=0; bypass_a=0; bypass_b=0;
        redirects=0; fall=0; drop0=0;
        for (i=1;i<=12;i=i+1) seen[i]=0;
        // Reset while the oldest instruction is about to write GPIO.
        code[0]=32'h10002023;
        repeat(2) @(negedge clk);
        rst=0;
        repeat(3) @(negedge clk);
        if (store !== 1) $fatal(1,"reset setup");
        rst=1;
        #1;
        if (store !== 0) $fatal(1,"write during reset");
        for(n=0;n<cases;n=n+1) begin
            @(negedge clk);
            if (trap!==0 || gpio!==0 || cpu.w_valid!==0) $fatal(1,"reset");
            if ($fscanf(file,"%d %h",count,egpio)!=2) $fatal(1,"header");
            for(i=0;i<64;i=i+1)
                if ($fscanf(file,"%h",code[i])!=1) $fatal(1,"rom");
            rst=0; cycles=0; j=0;
            while(trap!==1 && cycles<300) begin
                @(posedge clk);
                cycles=cycles+1;
                // Independent load-use check based on instruction formats.
                expect_wait = 0;
                if(cpu.x_valid && cpu.x_op==8 && cpu.x_rd!=0 && cpu.d_valid) begin
                    load_checks=load_checks+1;
                    case(cpu.d_op)
                        1,2,3,4,5,9,10,11: expect_wait = cpu.x_rd==cpu.d_r1 || cpu.x_rd==cpu.d_r2;
                        6,8: expect_wait = cpu.x_rd==cpu.d_r1;
                        default: expect_wait = 0;
                    endcase
                end
                if (cpu.stall!==expect_wait) $fatal(1,"stall mismatch");
                if (cpu.x_valid && !cpu.fault && cpu.x_op==10) begin
                    if (cpu.taken) taken_eq=taken_eq+1; else skip_eq=skip_eq+1;
                end
                if (cpu.x_valid && !cpu.fault && cpu.x_op==11) begin
                    if (cpu.taken) taken_ne=taken_ne+1; else skip_ne=skip_ne+1;
                end
                if (cpu.stall) begin
                    if(cpu.d_use_a && cpu.d_r1==cpu.x_rd) stall_a=stall_a+1;
                    if(cpu.d_use_b && cpu.d_r2==cpu.x_rd) stall_b=stall_b+1;
                end
                if (cpu.x_valid && cpu.fwd_a && cpu.x_op!=7 && cpu.x_op!=12 && cpu.x_op!=0) bypass_a=bypass_a+1;
                if (cpu.x_valid && cpu.fwd_b && ((cpu.x_op>=1 && cpu.x_op<=5)||(cpu.x_op>=9 && cpu.x_op<=11))) bypass_b=bypass_b+1;
                if (cpu.x_valid && cpu.taken && !cpu.fault) redirects=redirects+1;
                if (cpu.x_valid && (cpu.x_op==10 || cpu.x_op==11) && !cpu.taken) fall=fall+1;
                if (cpu.rf.regs[0]!==0) $fatal(1,"x0");
                if (cpu.w_valid) begin
                    if (j>=count) $fatal(1,"extra commit %d",n);
                    rc=$fscanf(file,"%h %h %h %h %h %h %h %h",epc,eop,ewe,erd,ewd,esw,eaddr,edata);
                    if (rc!=8 || cpu.w_pc!==epc || cpu.w_op!==eop[3:0] ||
                        cpu.we!==ewe[0] || store!==esw[0] ||
                        (cpu.we && (cpu.w_rd!==erd[4:0] || cpu.wd!==ewd)) ||
                        (store && (addr!==eaddr || data!==edata)) ||
                        (cpu.w_op==8 && addr!==eaddr))
                        $fatal(1,"case=%0d step=%0d pc=%h expected=%h wd=%h expected=%h",n,j,cpu.w_pc,epc,cpu.wd,ewd);
                    seen[cpu.w_op]=seen[cpu.w_op]+1;
                    if(cpu.w_write && cpu.w_rd==0) drop0=drop0+1;
                    j=j+1; retired=retired+1;
                end else if (store!==0 || cpu.we!==0) $fatal(1,"bubble side effect");
                @(negedge clk);
            end
            if (cycles>=300 || j!=count || gpio!==egpio[7:0]) $fatal(1,"case %d timeout/count/output %d/%d",n,j,count);
            repeat(2) begin
                @(negedge clk);
                if(trap!==1 || cpu.w_valid!==0 || store!==0 || cpu.we!==0) $fatal(1,"trap leaked");
            end
            rst=1;
        end
        for(i=1;i<=12;i=i+1) begin
            if (!seen[i]) $fatal(1,"op %d missing",i);
            $display("op %0d commits %0d",i,seen[i]);
        end
        if (!taken_eq || !taken_ne || !skip_eq || !skip_ne || !load_checks) $fatal(1,"branch/load coverage");
        $display("BEQ taken/fall %0d/%0d BNE taken/fall %0d/%0d load_checks %0d",taken_eq,skip_eq,taken_ne,skip_ne,load_checks);
        if (!stall_a || !stall_b || !bypass_a || !bypass_b || !redirects || !fall || !drop0)
            $fatal(1,"coverage hole");
        $display("PASS cases=%0d commits=%0d stalls(A/B)=%0d/%0d forward(A/B)=%0d/%0d redirect=%0d fall=%0d x0=%0d",cases,retired,stall_a,stall_b,bypass_a,bypass_b,redirects,fall,drop0);
        $finish;
    end
endmodule
