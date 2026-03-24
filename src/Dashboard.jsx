import { useState, useMemo } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell, Area, AreaChart, PieChart, Pie } from "recharts";

/* ═══════════════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════════════ */

const DRIVERS = [
  { id:1, name:"Marcus Johnson", avatar:"MJ", otp:97.2, trips:312, paxNoShows:3, cancelRate:1.2, avgWait:4.1, revenue:18720, trend:"up", zone:"North", tripsPerHr:2.8, multiloadPct:72, deadheadMi:124, loadedMi:488, vehicleUtil:0.42 },
  { id:2, name:"Angela Rivera", avatar:"AR", otp:95.8, trips:287, paxNoShows:5, cancelRate:2.1, avgWait:5.3, revenue:17220, trend:"up", zone:"Central", tripsPerHr:2.5, multiloadPct:68, deadheadMi:156, loadedMi:431, vehicleUtil:0.39 },
  { id:3, name:"David Chen", avatar:"DC", otp:94.1, trips:301, paxNoShows:4, cancelRate:1.8, avgWait:5.8, revenue:18060, trend:"stable", zone:"South", tripsPerHr:2.6, multiloadPct:65, deadheadMi:162, loadedMi:452, vehicleUtil:0.40 },
  { id:4, name:"Keisha Williams", avatar:"KW", otp:93.4, trips:268, paxNoShows:7, cancelRate:2.6, avgWait:6.2, revenue:16080, trend:"down", zone:"East", tripsPerHr:2.3, multiloadPct:58, deadheadMi:188, loadedMi:402, vehicleUtil:0.36 },
  { id:5, name:"Robert Martinez", avatar:"RM", otp:91.7, trips:295, paxNoShows:8, cancelRate:3.1, avgWait:7.4, revenue:17700, trend:"down", zone:"West", tripsPerHr:2.1, multiloadPct:52, deadheadMi:212, loadedMi:443, vehicleUtil:0.33 },
  { id:6, name:"Tamika Brown", avatar:"TB", otp:90.3, trips:244, paxNoShows:10, cancelRate:3.8, avgWait:8.1, revenue:14640, trend:"down", zone:"North", tripsPerHr:2.0, multiloadPct:48, deadheadMi:198, loadedMi:366, vehicleUtil:0.31 },
  { id:7, name:"James O'Brien", avatar:"JO", otp:88.9, trips:256, paxNoShows:12, cancelRate:4.2, avgWait:9.3, revenue:15360, trend:"down", zone:"Central", tripsPerHr:1.9, multiloadPct:44, deadheadMi:231, loadedMi:384, vehicleUtil:0.29 },
  { id:8, name:"Sofia Gutierrez", avatar:"SG", otp:96.5, trips:278, paxNoShows:2, cancelRate:0.9, avgWait:3.8, revenue:16680, trend:"up", zone:"South", tripsPerHr:2.7, multiloadPct:74, deadheadMi:111, loadedMi:417, vehicleUtil:0.43 },
  { id:9, name:"Terrence Hall", avatar:"TH", otp:87.2, trips:231, paxNoShows:15, cancelRate:5.1, avgWait:10.6, revenue:13860, trend:"down", zone:"East", tripsPerHr:1.7, multiloadPct:38, deadheadMi:254, loadedMi:347, vehicleUtil:0.27 },
  { id:10, name:"Lisa Nakamura", avatar:"LN", otp:92.8, trips:289, paxNoShows:6, cancelRate:2.4, avgWait:6.0, revenue:17340, trend:"stable", zone:"West", tripsPerHr:2.4, multiloadPct:62, deadheadMi:173, loadedMi:434, vehicleUtil:0.38 },
  { id:11, name:"Chris Patterson", avatar:"CP", otp:89.5, trips:248, paxNoShows:11, cancelRate:3.9, avgWait:8.7, revenue:14880, trend:"down", zone:"North", tripsPerHr:1.8, multiloadPct:41, deadheadMi:223, loadedMi:372, vehicleUtil:0.28 },
  { id:12, name:"Priya Sharma", avatar:"PS", otp:95.1, trips:305, paxNoShows:3, cancelRate:1.3, avgWait:4.5, revenue:18300, trend:"up", zone:"Central", tripsPerHr:2.6, multiloadPct:70, deadheadMi:137, loadedMi:458, vehicleUtil:0.41 },
];

const FUNDING_SOURCES = [
  { name:"Modivcare", otp:94.2, threshold:92, trips:845, revenue:50700, penalty:null, trend:[91,92.5,93,94.2,93.8,94.2], drivers:11, lateTrips:49, paxNoShows:14, etaAccuracy:91 },
  { name:"MTM", otp:91.8, threshold:93, trips:612, revenue:36720, penalty:"$2,140", trend:[90,89.5,91,91.2,92,91.8], drivers:8, lateTrips:50, paxNoShows:22, etaAccuracy:87 },
  { name:"SafeRide", otp:96.1, threshold:90, trips:534, revenue:32040, penalty:null, trend:[93,94,95.2,95.8,96,96.1], drivers:9, lateTrips:21, paxNoShows:8, etaAccuracy:94 },
  { name:"MAS", otp:89.4, threshold:92, trips:423, revenue:25380, penalty:"$3,820", trend:[88,87,88.5,89,89.2,89.4], drivers:7, lateTrips:45, paxNoShows:18, etaAccuracy:83 },
  { name:"Call The Car", otp:93.7, threshold:91, trips:398, revenue:23880, penalty:null, trend:[92,91.5,93,93.2,93.5,93.7], drivers:6, lateTrips:25, paxNoShows:10, etaAccuracy:90 },
  { name:"Kaizen Health", otp:90.1, threshold:92, trips:302, revenue:18120, penalty:"$1,560", trend:[89,88,89,90,89.8,90.1], drivers:5, lateTrips:30, paxNoShows:15, etaAccuracy:85 },
];

const MONTHLY_TREND = [
  { month:"Oct", companyOtp:90.2, driverAvg:89.8, threshold:92 },
  { month:"Nov", companyOtp:91.5, driverAvg:90.9, threshold:92 },
  { month:"Dec", companyOtp:90.8, driverAvg:90.1, threshold:92 },
  { month:"Jan", companyOtp:92.4, driverAvg:91.7, threshold:92 },
  { month:"Feb", companyOtp:93.1, driverAvg:92.5, threshold:92 },
  { month:"Mar", companyOtp:93.6, driverAvg:93.0, threshold:92 },
];

const DAILY_TREND = [
  { day:"Mon", otp:94.1, trips:187, paxNoShows:4 },
  { day:"Tue", otp:93.2, trips:201, paxNoShows:6 },
  { day:"Wed", otp:95.0, trips:195, paxNoShows:3 },
  { day:"Thu", otp:91.8, trips:210, paxNoShows:8 },
  { day:"Fri", otp:92.4, trips:223, paxNoShows:7 },
  { day:"Sat", otp:96.2, trips:98, paxNoShows:1 },
  { day:"Sun", otp:97.1, trips:42, paxNoShows:0 },
];

// Passenger-level trip data with names
const PASSENGER_TRIPS = [
  { id:"TR-40821", member:"Gloria Ramirez", memberId:"MBR-1042", pickup:"9:00 AM", dropoff:"9:32 AM", apptTime:"9:45 AM", status:"on-time", fundingSource:"Modivcare", type:"Wheelchair", facility:"Desert Valley Dialysis" },
  { id:"TR-40822", member:"Darnell Washington", memberId:"MBR-2187", pickup:"9:15 AM", dropoff:"9:55 AM", apptTime:"9:50 AM", status:"late", fundingSource:"MTM", type:"Ambulatory", facility:"Southwest Medical Group" },
  { id:"TR-40823", member:"Betty Chung", memberId:"MBR-0934", pickup:"10:00 AM", dropoff:"10:28 AM", apptTime:"10:30 AM", status:"on-time", fundingSource:"SafeRide", type:"Stretcher", facility:"Banner UMC" },
  { id:"TR-40824", member:"Harold Simmons", memberId:"MBR-3301", pickup:"10:30 AM", dropoff:"11:05 AM", apptTime:"11:00 AM", status:"late", fundingSource:"MAS", type:"Ambulatory", facility:"Valley Behavioral Health" },
  { id:"TR-40825", member:"Maria Santos", memberId:"MBR-1578", pickup:"11:00 AM", dropoff:"11:22 AM", apptTime:"11:30 AM", status:"on-time", fundingSource:"Modivcare", type:"Wheelchair", facility:"Abrazo Central" },
  { id:"TR-40826", member:"Robert Clearwater", memberId:"MBR-4412", pickup:"—", dropoff:"—", apptTime:"11:45 AM", status:"passenger-no-show", fundingSource:"Call The Car", type:"Ambulatory", facility:"Cactus Eye Clinic" },
  { id:"TR-40827", member:"Nguyen Thi Lan", memberId:"MBR-2890", pickup:"12:15 PM", dropoff:"12:42 PM", apptTime:"12:45 PM", status:"on-time", fundingSource:"Kaizen Health", type:"Ambulatory", facility:"Phoenix VA Clinic" },
  { id:"TR-40828", member:"James Whitehorse", memberId:"MBR-5567", pickup:"1:00 PM", dropoff:"1:35 PM", apptTime:"1:30 PM", status:"late", fundingSource:"MTM", type:"Wheelchair", facility:"Dignity Health Chandler" },
  { id:"TR-40829", member:"Patricia Owens", memberId:"MBR-1923", pickup:"—", dropoff:"—", apptTime:"2:00 PM", status:"passenger-no-show", fundingSource:"MAS", type:"Ambulatory", facility:"Banner Estrella" },
  { id:"TR-40830", member:"Chen Wei", memberId:"MBR-6034", pickup:"2:15 PM", dropoff:"2:48 PM", apptTime:"3:00 PM", status:"on-time", fundingSource:"Modivcare", type:"Wheelchair", facility:"Desert Valley Dialysis" },
  { id:"TR-40831", member:"Sandra Begay", memberId:"MBR-3478", pickup:"—", dropoff:"—", apptTime:"3:15 PM", status:"passenger-no-show", fundingSource:"MTM", type:"Ambulatory", facility:"Indian Health Services" },
  { id:"TR-40832", member:"Thomas Jefferson III", memberId:"MBR-7721", pickup:"3:30 PM", dropoff:"4:02 PM", apptTime:"4:00 PM", status:"late", fundingSource:"Kaizen Health", type:"Wheelchair", facility:"Abrazo Arrowhead" },
];

// Compliance items (competitor-inspired: document expiry tracking)
const COMPLIANCE_ITEMS = [
  { item:"CDL — Marcus Johnson", expires:"Apr 12, 2026", daysLeft:20, type:"license" },
  { item:"Vehicle Insurance — Unit 7", expires:"Apr 5, 2026", daysLeft:13, type:"insurance" },
  { item:"Drug Screen — Terrence Hall", expires:"Apr 1, 2026", daysLeft:9, type:"medical" },
  { item:"Vehicle Inspection — Unit 3", expires:"Mar 30, 2026", daysLeft:7, type:"vehicle" },
  { item:"CPR Cert — Tamika Brown", expires:"Mar 28, 2026", daysLeft:5, type:"medical" },
];

/* ═══════════════════════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════════════════════ */
const getOtpColor = (otp, threshold=92) => otp >= threshold+2 ? "#00C9A7" : otp >= threshold ? "#FFB020" : "#FF4D6A";
const getOtpFlag = (otp, threshold=92) => otp >= threshold+2 ? {label:"Excellent",bg:"rgba(0,201,167,0.12)",color:"#00C9A7"} : otp >= threshold ? {label:"At Risk",bg:"rgba(255,176,32,0.12)",color:"#FFB020"} : {label:"Below Target",bg:"rgba(255,77,106,0.12)",color:"#FF4D6A"};
const getTrendIcon = t => t==="up"?"↑":t==="down"?"↓":"→";
const fmt$ = v => `$${(v/1000).toFixed(1)}k`;

const C = {
  navyDark:"#0B1426", navyMid:"#111D35", navyCard:"#162040", navyLight:"#1C2A4A",
  teal:"#00C9A7", cyan:"#00D4FF", white:"#F0F4F8", muted:"#7A8BA7",
  border:"rgba(255,255,255,0.06)", red:"#FF4D6A", yellow:"#FFB020", purple:"#8B5CF6", orange:"#FF8C42",
};
const stC = {"on-time":C.teal,"late":C.red,"passenger-no-show":C.yellow};
const stL = {"on-time":"On Time","late":"Late","passenger-no-show":"Pax No-Show"};

/* ═══════════════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════════════ */
export default function Dashboard() {
  const [role, setRole] = useState("executive");
  const [selDriver, setSelDriver] = useState(null);
  const [selFunding, setSelFunding] = useState(null);
  const [selDay, setSelDay] = useState(null);
  const [selNoShowPanel, setSelNoShowPanel] = useState(false);
  const [tab, setTab] = useState("overview");
  const [timeRange, setTimeRange] = useState("monthly");
  const [sortBy, setSortBy] = useState("otp");
  const [sortDir, setSortDir] = useState("desc");

  const isExec = role === "executive";
  const closeAll = () => { setSelDriver(null); setSelFunding(null); setSelDay(null); setSelNoShowPanel(false); };

  const sorted = useMemo(() => [...DRIVERS].sort((a,b)=>(sortDir==="desc"?-1:1)*(a[sortBy]-b[sortBy])), [sortBy,sortDir]);
  const companyOtp=93.6, totalTrips=DRIVERS.reduce((s,d)=>s+d.trips,0), totalRev=DRIVERS.reduce((s,d)=>s+d.revenue,0);
  const totalPaxNS = DRIVERS.reduce((s,d)=>s+d.paxNoShows,0);
  const avgWait = (DRIVERS.reduce((s,d)=>s+d.avgWait,0)/DRIVERS.length).toFixed(1);
  const avgTPH = (DRIVERS.reduce((s,d)=>s+d.tripsPerHr,0)/DRIVERS.length).toFixed(1);
  const avgMultiload = Math.round(DRIVERS.reduce((s,d)=>s+d.multiloadPct,0)/DRIVERS.length);
  const totalDeadhead = DRIVERS.reduce((s,d)=>s+d.deadheadMi,0);
  const totalLoaded = DRIVERS.reduce((s,d)=>s+d.loadedMi,0);
  const deadheadPct = ((totalDeadhead/(totalDeadhead+totalLoaded))*100).toFixed(1);
  const penaltyTotal="$7,520", driversAtRisk=DRIVERS.filter(d=>d.otp<92).length;

  const handleSort = k => { if(sortBy===k) setSortDir(d=>d==="desc"?"asc":"desc"); else {setSortBy(k);setSortDir("desc");} };

  const noShowTrips = PASSENGER_TRIPS.filter(t=>t.status==="passenger-no-show");
  const lateTrips = PASSENGER_TRIPS.filter(t=>t.status==="late");

  /* ─── Tooltip ─── */
  const CTip = ({active,payload,label}) => {
    if(!active||!payload?.length) return null;
    return <div style={{background:C.navyCard,border:`1px solid ${C.border}`,borderRadius:8,padding:"10px 14px",fontSize:12}}>
      <div style={{color:C.muted,marginBottom:4}}>{label}</div>
      {payload.map((p,i)=><div key={i} style={{color:p.color,fontWeight:600}}>{p.name}: {typeof p.value==='number'?(p.name==='Revenue'?fmt$(p.value):p.value.toFixed?.(1)??p.value):p.value}{['otp','threshold','company','driver'].some(w=>p.name.toLowerCase().includes(w))?'%':''}</div>)}
    </div>;
  };

  /* ─── KPI Card ─── */
  const KPI = ({label,value,sub,color=C.teal,icon,onClick}) => (
    <div onClick={onClick} style={{background:C.navyCard,borderRadius:12,padding:"18px 20px",border:`1px solid ${C.border}`,position:"relative",overflow:"hidden",flex:1,minWidth:140,cursor:onClick?"pointer":"default",transition:"border-color 0.2s"}}
      onMouseEnter={e=>{if(onClick)e.currentTarget.style.borderColor=color+"55"}} onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${color},transparent)`}}/>
      <div style={{fontSize:11,color:C.muted,textTransform:"uppercase",letterSpacing:1.1,marginBottom:6,fontWeight:600}}>{label}</div>
      <div style={{fontSize:26,fontWeight:700,color:C.white,lineHeight:1.1}}>{value}</div>
      {sub&&<div style={{fontSize:11,color:C.muted,marginTop:5}}>{sub}</div>}
      {icon&&<div style={{position:"absolute",top:14,right:16,fontSize:20,opacity:0.2}}>{icon}</div>}
      {onClick&&<div style={{position:"absolute",bottom:6,right:12,fontSize:9,color:color,opacity:0.5}}>Drill in →</div>}
    </div>
  );

  /* ─── Slide Panel ─── */
  const Panel = ({title,onClose,children,wide}) => (<>
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.4)",zIndex:999}}/>
    <div style={{position:"fixed",top:0,right:0,width:wide?620:520,height:"100%",background:C.navyMid,borderLeft:`1px solid ${C.border}`,zIndex:1000,overflowY:"auto",boxShadow:"-8px 0 32px rgba(0,0,0,0.4)",animation:"slideIn 0.25s ease"}}>
      <style>{`@keyframes slideIn{from{transform:translateX(100%)}to{transform:translateX(0)}}`}</style>
      <div style={{padding:"18px 24px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{fontWeight:700,fontSize:16,color:C.white}}>{title}</div>
        <button onClick={onClose} style={{background:"rgba(255,255,255,0.06)",border:"none",color:C.muted,width:34,height:34,borderRadius:8,cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
      </div>
      <div style={{padding:22}}>{children}</div>
    </div>
  </>);

  /* ─── Mini KPIs ─── */
  const MiniKPIs = ({items}) => (
    <div style={{display:"grid",gridTemplateColumns:`repeat(${items.length>6?4:items.length>4?3:2},1fr)`,gap:8,marginBottom:18}}>
      {items.map((k,i)=><div key={i} style={{background:C.navyCard,borderRadius:9,padding:"10px 12px",border:`1px solid ${C.border}`}}>
        <div style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:0.7,marginBottom:2}}>{k.label}</div>
        <div style={{fontSize:18,fontWeight:700,color:k.color||C.white}}>{k.value}</div>
      </div>)}
    </div>
  );

  /* ─── Trip List with Member Names ─── */
  const TripList = ({trips,title,showMember=true}) => (<>
    <div style={{fontSize:13,fontWeight:700,color:C.white,marginBottom:8}}>{title}</div>
    <div style={{display:"flex",flexDirection:"column",gap:5}}>
      {trips.map(t=><div key={t.id} style={{background:C.navyCard,borderRadius:9,padding:"10px 14px",border:`1px solid ${C.border}`,display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:7,height:7,borderRadius:"50%",background:stC[t.status],flexShrink:0}}/>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:1}}>
            <span style={{fontSize:12,fontWeight:600,color:C.white}}>{showMember?t.member:t.id}</span>
            <span style={{fontSize:9,fontWeight:700,textTransform:"uppercase",letterSpacing:0.7,color:stC[t.status],background:`${stC[t.status]}18`,padding:"2px 7px",borderRadius:4}}>{stL[t.status]}</span>
          </div>
          {showMember&&<div style={{fontSize:10,color:C.muted}}>{t.memberId} • {t.id}</div>}
          <div style={{fontSize:10,color:C.muted}}>{t.fundingSource} • {t.type} • {t.facility}</div>
          <div style={{fontSize:10,color:C.muted}}>Appt {t.apptTime} • PU: {t.pickup} → DO: {t.dropoff}</div>
        </div>
      </div>)}
    </div>
  </>);

  /* ─── DRIVER PANEL ─── */
  const DriverPanel = ({d}) => {
    const flag=getOtpFlag(d.otp);
    const dhPct=((d.deadheadMi/(d.deadheadMi+d.loadedMi))*100).toFixed(1);
    const kpis=[
      {label:"On-Time %",value:`${d.otp}%`,color:getOtpColor(d.otp)},
      {label:"Trips/Hour",value:d.tripsPerHr,color:d.tripsPerHr>=2.5?C.teal:d.tripsPerHr>=2?C.yellow:C.red},
      {label:"Multiload %",value:`${d.multiloadPct}%`,color:d.multiloadPct>=65?C.teal:d.multiloadPct>=50?C.yellow:C.red},
      {label:"Deadhead Ratio",value:`${dhPct}%`,color:parseFloat(dhPct)<=25?C.teal:parseFloat(dhPct)<=35?C.yellow:C.red},
      {label:"Pax No-Shows",value:d.paxNoShows,color:d.paxNoShows>10?C.red:C.muted},
      {label:"Avg Wait",value:`${d.avgWait} min`,color:d.avgWait>8?C.red:C.teal},
      {label:"Loaded Miles",value:d.loadedMi,color:C.cyan},
      {label:"Deadhead Miles",value:d.deadheadMi,color:d.deadheadMi>200?C.red:C.muted},
    ];
    if(isExec) kpis.push({label:"Revenue",value:fmt$(d.revenue),color:C.purple});

    return <Panel title={`${d.name} — ${d.zone} Zone`} onClose={()=>setSelDriver(null)} wide>
      <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:18}}>
        <div style={{width:46,height:46,borderRadius:12,background:`linear-gradient(135deg,${C.teal},${C.cyan})`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:15,color:C.navyDark}}>{d.avatar}</div>
        <div>
          <div style={{fontWeight:700,fontSize:17,color:C.white}}>{d.name}</div>
          <div style={{fontSize:12,color:C.muted}}>{d.zone} Zone • {d.trips} trips • {d.tripsPerHr} trips/hr • Vehicle Util: {(d.vehicleUtil*100).toFixed(0)}%</div>
        </div>
      </div>
      <div style={{background:flag.bg,borderRadius:9,padding:"9px 14px",marginBottom:16,display:"flex",alignItems:"center",gap:9,border:`1px solid ${flag.color}22`}}>
        <div style={{width:9,height:9,borderRadius:"50%",background:flag.color}}/><span style={{color:flag.color,fontWeight:600,fontSize:12}}>{flag.label}</span>
        <span style={{color:C.muted,fontSize:11,marginLeft:"auto"}}>Threshold: 92%</span>
      </div>
      <MiniKPIs items={kpis}/>
      <TripList trips={PASSENGER_TRIPS} title="Today's Passengers" showMember={true}/>
    </Panel>;
  };

  /* ─── FUNDING SOURCE PANEL ─── */
  const FundingPanel = ({fs}) => {
    const flag=getOtpFlag(fs.otp,fs.threshold);
    const kpis=[
      {label:"OTP",value:`${fs.otp}%`,color:getOtpColor(fs.otp,fs.threshold)},
      {label:"Threshold",value:`${fs.threshold}%`,color:C.muted},
      {label:"Trips",value:fs.trips,color:C.cyan},
      {label:"Late Trips",value:fs.lateTrips,color:fs.lateTrips>40?C.red:C.muted},
      {label:"Pax No-Shows",value:fs.paxNoShows,color:fs.paxNoShows>15?C.red:C.muted},
      {label:"ETA Accuracy",value:`${fs.etaAccuracy}%`,color:fs.etaAccuracy>=90?C.teal:fs.etaAccuracy>=85?C.yellow:C.red},
    ];
    if(isExec){
      kpis.push({label:"Revenue",value:fmt$(fs.revenue),color:C.purple});
      if(fs.penalty) kpis.push({label:"Penalty",value:fs.penalty,color:C.red});
    }
    const fsTrips=PASSENGER_TRIPS.filter(t=>t.fundingSource===fs.name);
    return <Panel title={`${fs.name} — Funding Source`} onClose={()=>setSelFunding(null)} wide>
      <div style={{background:flag.bg,borderRadius:9,padding:"9px 14px",marginBottom:16,display:"flex",alignItems:"center",gap:9,border:`1px solid ${flag.color}22`}}>
        <div style={{width:9,height:9,borderRadius:"50%",background:flag.color}}/><span style={{color:flag.color,fontWeight:600,fontSize:12}}>{flag.label}</span>
        <span style={{color:C.muted,fontSize:11,marginLeft:"auto"}}>{fs.otp>=fs.threshold?`+${(fs.otp-fs.threshold).toFixed(1)}%`:`${(fs.otp-fs.threshold).toFixed(1)}%`} vs target</span>
      </div>
      <MiniKPIs items={kpis}/>
      <div style={{fontSize:13,fontWeight:700,color:C.white,marginBottom:8}}>6-Month Trend</div>
      <div style={{height:90,marginBottom:20}}>
        <ResponsiveContainer width="100%" height={90}>
          <AreaChart data={fs.trend.map((v,i)=>({month:["Oct","Nov","Dec","Jan","Feb","Mar"][i],v}))}>
            <defs><linearGradient id="fsTr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={getOtpColor(fs.otp,fs.threshold)} stopOpacity={0.3}/><stop offset="100%" stopColor={getOtpColor(fs.otp,fs.threshold)} stopOpacity={0}/></linearGradient></defs>
            <XAxis dataKey="month" tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/><YAxis domain={["dataMin-2","dataMax+2"]} hide/>
            <ReferenceLine y={fs.threshold} stroke={C.red} strokeDasharray="4 3" strokeWidth={1}/>
            <Area type="monotone" dataKey="v" stroke={getOtpColor(fs.otp,fs.threshold)} fill="url(#fsTr)" strokeWidth={2} dot={{r:3,fill:getOtpColor(fs.otp,fs.threshold)}}/>
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <TripList trips={fsTrips} title={`${fs.name} Passengers`}/>
      {fsTrips.length===0&&<div style={{color:C.muted,fontSize:11,padding:14,textAlign:"center"}}>No sample trips for this source. Production would query full dataset.</div>}
    </Panel>;
  };

  /* ─── NO-SHOW PANEL ─── */
  const NoShowPanel = () => (<Panel title="Passenger No-Shows & Late Trips" onClose={()=>setSelNoShowPanel(false)} wide>
    <div style={{fontSize:13,fontWeight:700,color:C.yellow,marginBottom:10}}>Passenger No-Shows ({noShowTrips.length})</div>
    <div style={{display:"flex",flexDirection:"column",gap:5,marginBottom:20}}>
      {noShowTrips.map(t=><div key={t.id} style={{background:C.navyCard,borderRadius:9,padding:"10px 14px",border:`1px solid ${C.yellow}22`,borderLeft:`3px solid ${C.yellow}`}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
          <span style={{fontSize:13,fontWeight:700,color:C.white}}>{t.member}</span>
          <span style={{fontSize:9,fontWeight:700,color:C.yellow,background:`${C.yellow}18`,padding:"2px 7px",borderRadius:4}}>PAX NO-SHOW</span>
        </div>
        <div style={{fontSize:10,color:C.muted}}>{t.memberId} • {t.id} • {t.fundingSource}</div>
        <div style={{fontSize:10,color:C.muted}}>Appt: {t.apptTime} at {t.facility} • {t.type}</div>
      </div>)}
    </div>
    <div style={{fontSize:13,fontWeight:700,color:C.red,marginBottom:10}}>Late Arrivals ({lateTrips.length})</div>
    <div style={{display:"flex",flexDirection:"column",gap:5}}>
      {lateTrips.map(t=><div key={t.id} style={{background:C.navyCard,borderRadius:9,padding:"10px 14px",border:`1px solid ${C.red}22`,borderLeft:`3px solid ${C.red}`}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
          <span style={{fontSize:13,fontWeight:700,color:C.white}}>{t.member}</span>
          <span style={{fontSize:9,fontWeight:700,color:C.red,background:`${C.red}18`,padding:"2px 7px",borderRadius:4}}>LATE</span>
        </div>
        <div style={{fontSize:10,color:C.muted}}>{t.memberId} • {t.id} • {t.fundingSource}</div>
        <div style={{fontSize:10,color:C.muted}}>Appt: {t.apptTime} → Arrived: {t.dropoff} at {t.facility}</div>
      </div>)}
    </div>
  </Panel>);

  /* ─── Day Panel ─── */
  const DayPanel = ({day}) => <Panel title={`${day.day} — Daily Breakdown`} onClose={()=>setSelDay(null)}>
    <MiniKPIs items={[{label:"OTP",value:`${day.otp}%`,color:getOtpColor(day.otp)},{label:"Trips",value:day.trips,color:C.cyan},{label:"Pax No-Shows",value:day.paxNoShows,color:day.paxNoShows>5?C.yellow:C.muted}]}/>
    <TripList trips={PASSENGER_TRIPS.slice(0,6)} title={`${day.day} Passengers`}/>
  </Panel>;

  const hRow = {borderBottom:`1px solid ${C.border}`,cursor:"pointer",transition:"background 0.15s"};

  /* ═══════════════════════════════════════════════════════════════
     RENDER
     ═══════════════════════════════════════════════════════════════ */
  return (
    <div style={{minHeight:"100vh",background:C.navyDark,color:C.white,fontFamily:"'DM Sans','Segoe UI',-apple-system,sans-serif"}}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet"/>

      {/* NAV */}
      <div style={{background:C.navyMid,borderBottom:`1px solid ${C.border}`,padding:"0 28px",height:58,display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:100}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{display:"flex",alignItems:"center",gap:7}}>
            <div style={{width:30,height:30,borderRadius:7,background:`linear-gradient(135deg,${C.teal},${C.cyan})`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:13,color:C.navyDark}}>M</div>
            <span style={{fontWeight:700,fontSize:15,letterSpacing:-0.3}}>MediRoutes</span>
          </div>
          <div style={{width:1,height:22,background:C.border,margin:"0 6px"}}/>
          <span style={{fontSize:13,color:C.muted,fontWeight:500}}>On-Time Performance</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{display:"flex",background:C.navyDark,borderRadius:7,padding:2,border:`1px solid ${C.border}`}}>
            {["executive","dispatcher"].map(r=><button key={r} onClick={()=>{setRole(r);setTab("overview");closeAll();}} style={{padding:"5px 14px",borderRadius:5,border:"none",cursor:"pointer",fontSize:11,fontWeight:600,textTransform:"capitalize",transition:"all 0.2s",background:role===r?C.teal:"transparent",color:role===r?C.navyDark:C.muted}}>{r}</button>)}
          </div>
          <div style={{display:"flex",background:C.navyDark,borderRadius:7,padding:2,border:`1px solid ${C.border}`}}>
            {["daily","monthly"].map(t=><button key={t} onClick={()=>setTimeRange(t)} style={{padding:"5px 12px",borderRadius:5,border:"none",cursor:"pointer",fontSize:11,fontWeight:600,textTransform:"capitalize",transition:"all 0.2s",background:timeRange===t?"rgba(0,201,167,0.15)":"transparent",color:timeRange===t?C.teal:C.muted}}>{t}</button>)}
          </div>
        </div>
      </div>

      {/* TABS */}
      <div style={{background:C.navyMid,borderBottom:`1px solid ${C.border}`,padding:"0 28px",display:"flex",gap:0}}>
        {(isExec
          ?[{key:"overview",label:"Overview"},{key:"funding",label:"Funding Source OTP"},{key:"drivers",label:"Driver Leaderboard"},{key:"efficiency",label:"Fleet Efficiency"},{key:"compliance",label:"Compliance"}]
          :[{key:"overview",label:"Live OTP"},{key:"drivers",label:"Driver Status"},{key:"efficiency",label:"Fleet Efficiency"},{key:"alerts",label:"Alerts"}]
        ).map(t=><button key={t.key} onClick={()=>{setTab(t.key);closeAll();}} style={{padding:"12px 20px",border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:"transparent",color:tab===t.key?C.teal:C.muted,borderBottom:`2px solid ${tab===t.key?C.teal:"transparent"}`,transition:"all 0.2s"}}>{t.label}</button>)}
      </div>

      {/* CONTENT */}
      <div style={{padding:"22px 28px",maxWidth:1380,margin:"0 auto"}}>

        {/* ━━━ OVERVIEW ━━━ */}
        {tab==="overview"&&<>
          <div style={{display:"flex",gap:12,marginBottom:22,flexWrap:"wrap"}}>
            <KPI label="Company OTP" value={`${companyOtp}%`} sub="↑ 0.5% from last month" color={C.teal} icon="📊" onClick={()=>setTab("drivers")}/>
            <KPI label="Total Trips" value={totalTrips.toLocaleString()} sub={`${avgTPH} trips/hr avg`} color={C.cyan} icon="🚐" onClick={()=>setTab("drivers")}/>
            <KPI label="Pax No-Shows" value={totalPaxNS} sub={`${avgWait} min avg wait`} color={C.yellow} icon="👤" onClick={()=>setSelNoShowPanel(true)}/>
            <KPI label="Multiload %" value={`${avgMultiload}%`} sub={`${deadheadPct}% deadhead ratio`} color={C.orange} icon="🔄" onClick={()=>setTab("efficiency")}/>
            {isExec&&<KPI label="Revenue" value={`$${(totalRev/1000).toFixed(0)}k`} sub="Across all funding sources" color={C.purple} icon="💰" onClick={()=>setTab("funding")}/>}
            {isExec&&<KPI label="Penalties" value={penaltyTotal} sub={`${driversAtRisk} drivers below target`} color={C.red} icon="⚠" onClick={()=>setTab("funding")}/>}
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:22}}>
            <div style={{background:C.navyCard,borderRadius:12,padding:"18px 20px",border:`1px solid ${C.border}`}}>
              <div style={{fontSize:13,fontWeight:700,marginBottom:14,color:C.white}}>
                {timeRange==="monthly"?"Monthly OTP Trend":"Daily OTP This Week"}
                {timeRange==="daily"&&<span style={{fontSize:10,color:C.muted,fontWeight:500,marginLeft:6}}>Click bars to drill in</span>}
              </div>
              <ResponsiveContainer width="100%" height={200}>
                {timeRange==="monthly"?
                  <AreaChart data={MONTHLY_TREND}>
                    <defs><linearGradient id="tG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.teal} stopOpacity={0.25}/><stop offset="100%" stopColor={C.teal} stopOpacity={0}/></linearGradient></defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border}/><XAxis dataKey="month" tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/><YAxis domain={[88,96]} tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/>
                    <Tooltip content={<CTip/>}/><ReferenceLine y={92} stroke={C.red} strokeDasharray="6 4" strokeWidth={1.5} label={{value:"92% Min",fill:C.red,fontSize:9,position:"insideTopRight"}}/>
                    <Area type="monotone" dataKey="companyOtp" name="Company OTP" stroke={C.teal} fill="url(#tG)" strokeWidth={2.5} dot={{r:3,fill:C.teal}}/>
                    <Line type="monotone" dataKey="driverAvg" name="Driver Avg" stroke={C.cyan} strokeWidth={1.5} strokeDasharray="4 4" dot={false}/>
                  </AreaChart>:
                  <BarChart data={DAILY_TREND} onClick={e=>{if(e?.activePayload?.[0])setSelDay(e.activePayload[0].payload)}}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border}/><XAxis dataKey="day" tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/><YAxis domain={[88,100]} tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/>
                    <Tooltip content={<CTip/>}/><ReferenceLine y={92} stroke={C.red} strokeDasharray="6 4" strokeWidth={1.5}/>
                    <Bar dataKey="otp" name="OTP" radius={[5,5,0,0]} barSize={28} style={{cursor:"pointer"}}>{DAILY_TREND.map((d,i)=><Cell key={i} fill={d.otp>=92?C.teal:C.red} opacity={0.85}/>)}</Bar>
                  </BarChart>}
              </ResponsiveContainer>
            </div>
            <div style={{background:C.navyCard,borderRadius:12,padding:"18px 20px",border:`1px solid ${C.border}`}}>
              <div style={{fontSize:13,fontWeight:700,marginBottom:14,color:C.white}}>Funding Source OTP vs Threshold <span style={{fontSize:10,color:C.muted,fontWeight:500,marginLeft:6}}>Click to drill in</span></div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={[...FUNDING_SOURCES].sort((a,b)=>a.otp-b.otp)} layout="vertical" onClick={e=>{if(e?.activeLabel){const fs=FUNDING_SOURCES.find(f=>f.name===e.activeLabel);if(fs)setSelFunding(fs)}}}>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border} horizontal={false}/><XAxis type="number" domain={[84,100]} tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/>
                  <YAxis type="category" dataKey="name" tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false} width={85}/><Tooltip content={<CTip/>}/>
                  <Bar dataKey="otp" name="OTP" radius={[0,5,5,0]} barSize={16} style={{cursor:"pointer"}}>{[...FUNDING_SOURCES].sort((a,b)=>a.otp-b.otp).map((f,i)=><Cell key={i} fill={f.otp>=f.threshold?C.teal:C.red} opacity={0.85}/>)}</Bar>
                  <Bar dataKey="threshold" name="Threshold" radius={[0,4,4,0]} barSize={16} fill={C.muted} opacity={0.2}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Driver Table */}
          <div style={{background:C.navyCard,borderRadius:12,border:`1px solid ${C.border}`,overflow:"hidden"}}>
            <div style={{padding:"14px 20px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:`1px solid ${C.border}`}}>
              <span style={{fontSize:13,fontWeight:700}}>Driver Leaderboard — Top & Bottom <span style={{fontSize:10,color:C.muted,fontWeight:500}}>• Click rows to drill in</span></span>
              <button onClick={()=>setTab("drivers")} style={{background:"rgba(0,201,167,0.1)",border:`1px solid ${C.teal}33`,borderRadius:6,color:C.teal,fontSize:11,fontWeight:600,padding:"5px 12px",cursor:"pointer"}}>View All →</button>
            </div>
            <div style={{overflowX:"auto"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                <thead><tr style={{borderBottom:`1px solid ${C.border}`}}>
                  {["#","Driver","OTP","Status","Trips","Trips/Hr","Multiload","Pax No-Shows","Avg Wait",...(isExec?["Revenue"]:[])].map(h=><th key={h} style={{padding:"9px 14px",textAlign:"left",color:C.muted,fontWeight:600,fontSize:10,textTransform:"uppercase",letterSpacing:0.8}}>{h}</th>)}
                </tr></thead>
                <tbody>
                  {[...sorted.slice(0,3),...sorted.slice(-3)].map((d,i)=>{
                    const flag=getOtpFlag(d.otp), rank=i<3?i+1:DRIVERS.length-2+(i-3);
                    return <tr key={d.id} onClick={()=>setSelDriver(d)} style={hRow} onMouseEnter={e=>e.currentTarget.style.background=C.navyLight} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                      <td style={{padding:"10px 14px",fontWeight:600,color:C.muted,fontFamily:"'JetBrains Mono',monospace",fontSize:11}}>{rank}</td>
                      <td style={{padding:"10px 14px"}}><div style={{display:"flex",alignItems:"center",gap:9}}>
                        <div style={{width:30,height:30,borderRadius:7,background:`linear-gradient(135deg,${getOtpColor(d.otp)}44,${getOtpColor(d.otp)}22)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,color:getOtpColor(d.otp)}}>{d.avatar}</div>
                        <div><div style={{fontWeight:600,fontSize:12}}>{d.name}</div><div style={{fontSize:10,color:C.muted}}>{d.zone}</div></div>
                      </div></td>
                      <td style={{padding:"10px 14px",fontWeight:700,color:getOtpColor(d.otp),fontFamily:"'JetBrains Mono',monospace"}}>{d.otp}% <span style={{fontSize:10,opacity:0.7}}>{getTrendIcon(d.trend)}</span></td>
                      <td style={{padding:"10px 14px"}}><span style={{background:flag.bg,color:flag.color,padding:"2px 9px",borderRadius:18,fontSize:10,fontWeight:600}}>{flag.label}</span></td>
                      <td style={{padding:"10px 14px",color:C.muted}}>{d.trips}</td>
                      <td style={{padding:"10px 14px",color:d.tripsPerHr>=2.5?C.teal:C.yellow,fontFamily:"'JetBrains Mono',monospace",fontSize:11}}>{d.tripsPerHr}</td>
                      <td style={{padding:"10px 14px",color:d.multiloadPct>=65?C.teal:C.yellow}}>{d.multiloadPct}%</td>
                      <td style={{padding:"10px 14px",color:d.paxNoShows>10?C.red:C.muted}}>{d.paxNoShows}</td>
                      <td style={{padding:"10px 14px",color:d.avgWait>8?C.yellow:C.muted}}>{d.avgWait} min</td>
                      {isExec&&<td style={{padding:"10px 14px",fontFamily:"'JetBrains Mono',monospace",fontSize:11}}>{fmt$(d.revenue)}</td>}
                    </tr>;
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>}

        {/* ━━━ FUNDING SOURCE TAB ━━━ */}
        {tab==="funding"&&<div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div style={{display:"flex",gap:12,marginBottom:6,flexWrap:"wrap"}}>
            <KPI label="Funding Sources" value={FUNDING_SOURCES.length} sub="Active this month" color={C.cyan}/>
            <KPI label="Lowest OTP" value={`${[...FUNDING_SOURCES].sort((a,b)=>a.otp-b.otp)[0].otp}%`} sub={[...FUNDING_SOURCES].sort((a,b)=>a.otp-b.otp)[0].name} color={C.red} onClick={()=>setSelFunding([...FUNDING_SOURCES].sort((a,b)=>a.otp-b.otp)[0])}/>
            {isExec&&<KPI label="Total Penalties" value={`$${(FUNDING_SOURCES.reduce((s,f)=>s+(f.penalty?parseFloat(f.penalty.replace(/[$,]/g,'')):0),0)/1000).toFixed(1)}k`} sub={`${FUNDING_SOURCES.filter(f=>f.penalty).length} below threshold`} color={C.red}/>}
            {isExec&&<KPI label="At-Risk Revenue" value={fmt$(FUNDING_SOURCES.filter(f=>f.otp<f.threshold).reduce((s,f)=>s+f.revenue,0))} sub="Revenue on penalized sources" color={C.yellow}/>}
          </div>
          <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:-4}}><div style={{width:7,height:7,borderRadius:"50%",background:C.red}}/><span style={{fontSize:11,color:C.muted,fontWeight:600,textTransform:"uppercase",letterSpacing:0.8}}>Sorted by OTP — worst first • Click to drill in</span></div>
          {[...FUNDING_SOURCES].sort((a,b)=>a.otp-b.otp).map((f,idx)=>{
            const flag=getOtpFlag(f.otp,f.threshold),delta=f.otp-f.threshold,below=f.otp<f.threshold;
            return <div key={f.name} onClick={()=>setSelFunding(f)} style={{background:C.navyCard,borderRadius:12,padding:"18px 22px",border:`1px solid ${below?C.red+'33':C.border}`,borderLeft:`4px solid ${getOtpColor(f.otp,f.threshold)}`,position:"relative",overflow:"hidden",cursor:"pointer",transition:"border-color 0.2s"}}
              onMouseEnter={e=>e.currentTarget.style.borderColor=getOtpColor(f.otp,f.threshold)+"77"} onMouseLeave={e=>e.currentTarget.style.borderColor=below?C.red+'33':C.border}>
              {below&&<div style={{position:"absolute",top:0,right:0,background:C.red+'18',padding:"3px 10px",borderBottomLeftRadius:7,fontSize:9,fontWeight:700,color:C.red,textTransform:"uppercase",letterSpacing:0.7}}>Penalty Active</div>}
              <div style={{display:"flex",alignItems:"center",gap:18,flexWrap:"wrap"}}>
                <div style={{flex:"0 0 160px",minWidth:130}}>
                  <div style={{fontSize:15,fontWeight:700,marginBottom:2}}>{f.name}</div>
                  <div style={{fontSize:10,color:C.muted}}>{f.drivers} drivers • {f.paxNoShows} pax no-shows • ETA {f.etaAccuracy}%</div>
                </div>
                <div style={{flex:"0 0 85px",textAlign:"center"}}>
                  <div style={{fontSize:26,fontWeight:700,color:getOtpColor(f.otp,f.threshold),fontFamily:"'JetBrains Mono',monospace",lineHeight:1.1}}>{f.otp}%</div>
                  <div style={{fontSize:9,color:C.muted,marginTop:2}}>Target: {f.threshold}%</div>
                </div>
                <div style={{flex:"0 0 90px",textAlign:"center"}}>
                  <span style={{background:flag.bg,color:flag.color,padding:"3px 10px",borderRadius:18,fontSize:10,fontWeight:700,display:"inline-block"}}>{delta>=0?`+${delta.toFixed(1)}`:delta.toFixed(1)}%</span>
                  {isExec&&f.penalty&&<div style={{fontSize:11,color:C.red,marginTop:5,fontWeight:700}}>{f.penalty}</div>}
                </div>
                <div style={{flex:"0 0 140px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"3px 14px"}}>
                  {[{label:"Trips",value:f.trips},{label:"Late",value:f.lateTrips,warn:f.lateTrips>40},...(isExec?[{label:"Revenue",value:fmt$(f.revenue)}]:[]),{label:"Late %",value:`${((f.lateTrips/f.trips)*100).toFixed(1)}%`,warn:(f.lateTrips/f.trips)>0.1}].map((s,i)=><div key={i}><div style={{fontSize:8,color:C.muted,textTransform:"uppercase",letterSpacing:0.7}}>{s.label}</div><div style={{fontSize:12,fontWeight:600,color:s.warn?C.yellow:C.white}}>{s.value}</div></div>)}
                </div>
                <div style={{flex:1,minWidth:100,height:45}}>
                  <ResponsiveContainer width="100%" height={45}><LineChart data={f.trend.map((v,i)=>({i,v}))}><Line type="monotone" dataKey="v" stroke={getOtpColor(f.otp,f.threshold)} strokeWidth={2} dot={false}/><ReferenceLine y={f.threshold} stroke={C.muted} strokeDasharray="3 3" strokeWidth={1}/></LineChart></ResponsiveContainer>
                </div>
              </div>
            </div>;
          })}
        </div>}

        {/* ━━━ DRIVERS TAB ━━━ */}
        {tab==="drivers"&&<div style={{background:C.navyCard,borderRadius:12,border:`1px solid ${C.border}`,overflow:"hidden"}}>
          <div style={{padding:"14px 20px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{fontSize:13,fontWeight:700}}>All Drivers — {sorted.length} active <span style={{fontSize:10,color:C.muted,fontWeight:500}}>• Click to drill in</span></span>
            <div style={{display:"flex",gap:5}}>
              {(isExec?["otp","tripsPerHr","multiloadPct","revenue","avgWait"]:["otp","tripsPerHr","multiloadPct","avgWait"]).map(k=><button key={k} onClick={()=>handleSort(k)} style={{padding:"4px 10px",borderRadius:5,border:`1px solid ${sortBy===k?C.teal+"44":C.border}`,background:sortBy===k?"rgba(0,201,167,0.1)":"transparent",color:sortBy===k?C.teal:C.muted,fontSize:10,fontWeight:600,cursor:"pointer"}}>{k==="avgWait"?"Wait":k==="tripsPerHr"?"Trips/Hr":k==="multiloadPct"?"Multiload":k.charAt(0).toUpperCase()+k.slice(1)} {sortBy===k?(sortDir==="desc"?"↓":"↑"):""}</button>)}
            </div>
          </div>
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
              <thead><tr style={{borderBottom:`1px solid ${C.border}`}}>
                {["#","Driver","OTP %","Status","Trips","Trips/Hr","Multiload","Deadhead","Pax No-Shows","Cancel %","Avg Wait",...(isExec?["Revenue"]:[]),"Trend"].map(h=><th key={h} style={{padding:"9px 12px",textAlign:"left",color:C.muted,fontWeight:600,fontSize:9,textTransform:"uppercase",letterSpacing:0.7}}>{h}</th>)}
              </tr></thead>
              <tbody>{sorted.map((d,i)=>{
                const flag=getOtpFlag(d.otp), dhPct=((d.deadheadMi/(d.deadheadMi+d.loadedMi))*100).toFixed(0);
                return <tr key={d.id} onClick={()=>setSelDriver(d)} style={hRow} onMouseEnter={e=>e.currentTarget.style.background=C.navyLight} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <td style={{padding:"9px 12px",fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:C.muted}}>{i+1}</td>
                  <td style={{padding:"9px 12px"}}><div style={{display:"flex",alignItems:"center",gap:8}}>
                    <div style={{width:28,height:28,borderRadius:7,background:`linear-gradient(135deg,${getOtpColor(d.otp)}44,${getOtpColor(d.otp)}22)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,color:getOtpColor(d.otp)}}>{d.avatar}</div>
                    <div><div style={{fontWeight:600,fontSize:12}}>{d.name}</div><div style={{fontSize:9,color:C.muted}}>{d.zone}</div></div>
                  </div></td>
                  <td style={{padding:"9px 12px",fontWeight:700,color:getOtpColor(d.otp),fontFamily:"'JetBrains Mono',monospace"}}>{d.otp}%</td>
                  <td style={{padding:"9px 12px"}}><span style={{background:flag.bg,color:flag.color,padding:"2px 8px",borderRadius:16,fontSize:10,fontWeight:600}}>{flag.label}</span></td>
                  <td style={{padding:"9px 12px",color:C.muted}}>{d.trips}</td>
                  <td style={{padding:"9px 12px",color:d.tripsPerHr>=2.5?C.teal:C.yellow,fontFamily:"'JetBrains Mono',monospace",fontSize:11}}>{d.tripsPerHr}</td>
                  <td style={{padding:"9px 12px",color:d.multiloadPct>=65?C.teal:d.multiloadPct>=50?C.yellow:C.red}}>{d.multiloadPct}%</td>
                  <td style={{padding:"9px 12px",color:parseFloat(dhPct)>30?C.yellow:C.muted,fontSize:11}}>{dhPct}% <span style={{fontSize:9,color:C.muted}}>({d.deadheadMi}mi)</span></td>
                  <td style={{padding:"9px 12px",color:d.paxNoShows>10?C.red:C.muted}}>{d.paxNoShows}</td>
                  <td style={{padding:"9px 12px",color:d.cancelRate>3?C.yellow:C.muted}}>{d.cancelRate}%</td>
                  <td style={{padding:"9px 12px",color:d.avgWait>8?C.yellow:C.muted}}>{d.avgWait}m</td>
                  {isExec&&<td style={{padding:"9px 12px",fontFamily:"'JetBrains Mono',monospace",fontSize:11}}>{fmt$(d.revenue)}</td>}
                  <td style={{padding:"9px 12px",fontSize:14,color:d.trend==="up"?C.teal:d.trend==="down"?C.red:C.muted}}>{getTrendIcon(d.trend)}</td>
                </tr>;
              })}</tbody>
            </table>
          </div>
        </div>}

        {/* ━━━ FLEET EFFICIENCY TAB (competitor-inspired) ━━━ */}
        {tab==="efficiency"&&<>
          <div style={{display:"flex",gap:12,marginBottom:22,flexWrap:"wrap"}}>
            <KPI label="Avg Trips/Hour" value={avgTPH} sub="Industry avg: 2.1" color={parseFloat(avgTPH)>=2.3?C.teal:C.yellow} icon="⏱"/>
            <KPI label="Avg Multiload %" value={`${avgMultiload}%`} sub="Target: 65%+" color={avgMultiload>=65?C.teal:C.yellow} icon="🔄"/>
            <KPI label="Deadhead Ratio" value={`${deadheadPct}%`} sub={`${totalDeadhead.toLocaleString()} empty mi this month`} color={parseFloat(deadheadPct)<=30?C.teal:C.red} icon="🛣️"/>
            <KPI label="Loaded Miles" value={totalLoaded.toLocaleString()} sub="Revenue-generating miles" color={C.cyan} icon="✅"/>
            <KPI label="Avg Vehicle Util" value={`${((DRIVERS.reduce((s,d)=>s+d.vehicleUtil,0)/DRIVERS.length)*100).toFixed(0)}%`} sub="Industry avg: 35%" color={C.purple} icon="🚐"/>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:22}}>
            {/* Multiload % by Driver */}
            <div style={{background:C.navyCard,borderRadius:12,padding:"18px 20px",border:`1px solid ${C.border}`}}>
              <div style={{fontSize:13,fontWeight:700,marginBottom:14}}>Multiload % by Driver <span style={{fontSize:10,color:C.muted,fontWeight:500}}>Click to drill in</span></div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={[...DRIVERS].sort((a,b)=>b.multiloadPct-a.multiloadPct)} layout="vertical" onClick={e=>{if(e?.activeLabel){const d=DRIVERS.find(x=>x.name===e.activeLabel);if(d)setSelDriver(d)}}}>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border} horizontal={false}/><XAxis type="number" domain={[0,100]} tick={{fill:C.muted,fontSize:9}} axisLine={false} tickLine={false}/>
                  <YAxis type="category" dataKey="name" tick={{fill:C.muted,fontSize:9}} axisLine={false} tickLine={false} width={100}/><Tooltip content={<CTip/>}/>
                  <ReferenceLine x={65} stroke={C.teal} strokeDasharray="4 3" strokeWidth={1}/>
                  <Bar dataKey="multiloadPct" name="Multiload %" radius={[0,5,5,0]} barSize={14} style={{cursor:"pointer"}}>{[...DRIVERS].sort((a,b)=>b.multiloadPct-a.multiloadPct).map((d,i)=><Cell key={i} fill={d.multiloadPct>=65?C.teal:d.multiloadPct>=50?C.yellow:C.red} opacity={0.85}/>)}</Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            {/* Deadhead vs Loaded */}
            <div style={{background:C.navyCard,borderRadius:12,padding:"18px 20px",border:`1px solid ${C.border}`}}>
              <div style={{fontSize:13,fontWeight:700,marginBottom:14}}>Deadhead vs Loaded Miles by Driver <span style={{fontSize:10,color:C.muted,fontWeight:500}}>Click to drill in</span></div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={[...DRIVERS].sort((a,b)=>(b.deadheadMi/(b.deadheadMi+b.loadedMi))-(a.deadheadMi/(a.deadheadMi+a.loadedMi)))} layout="vertical" onClick={e=>{if(e?.activeLabel){const d=DRIVERS.find(x=>x.name===e.activeLabel);if(d)setSelDriver(d)}}}>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border} horizontal={false}/><XAxis type="number" tick={{fill:C.muted,fontSize:9}} axisLine={false} tickLine={false}/>
                  <YAxis type="category" dataKey="name" tick={{fill:C.muted,fontSize:9}} axisLine={false} tickLine={false} width={100}/><Tooltip content={<CTip/>}/>
                  <Bar dataKey="deadheadMi" name="Deadhead Mi" stackId="a" fill={C.red} opacity={0.6} barSize={14}/>
                  <Bar dataKey="loadedMi" name="Loaded Mi" stackId="a" fill={C.teal} opacity={0.7} radius={[0,5,5,0]} barSize={14}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>}

        {/* ━━━ COMPLIANCE TAB (exec only, competitor-inspired) ━━━ */}
        {tab==="compliance"&&<div style={{display:"flex",flexDirection:"column",gap:12}}>
          <div style={{fontSize:13,fontWeight:700,marginBottom:4}}>Upcoming Expirations <span style={{fontSize:10,color:C.muted,fontWeight:500}}>Driver credentials, vehicle docs, certifications</span></div>
          {COMPLIANCE_ITEMS.map((c,i)=>{
            const urgency = c.daysLeft<=7?"critical":c.daysLeft<=14?"warning":"info";
            const uColor = urgency==="critical"?C.red:urgency==="warning"?C.yellow:C.teal;
            return <div key={i} style={{background:C.navyCard,borderRadius:10,padding:"14px 18px",border:`1px solid ${C.border}`,borderLeft:`3px solid ${uColor}`,display:"flex",alignItems:"center",gap:14}}>
              <div style={{width:10,height:10,borderRadius:"50%",background:uColor,boxShadow:`0 0 8px ${uColor}55`,flexShrink:0}}/>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:600,color:C.white}}>{c.item}</div>
                <div style={{fontSize:11,color:C.muted}}>Expires: {c.expires} • Type: {c.type}</div>
              </div>
              <div style={{background:`${uColor}18`,padding:"4px 12px",borderRadius:16,fontSize:11,fontWeight:700,color:uColor}}>{c.daysLeft}d left</div>
            </div>;
          })}
        </div>}

        {/* ━━━ ALERTS TAB (dispatcher) ━━━ */}
        {tab==="alerts"&&<div style={{display:"flex",flexDirection:"column",gap:10}}>
          <div style={{fontSize:13,fontWeight:700,marginBottom:4}}>Active Alerts <span style={{fontSize:10,color:C.muted,fontWeight:500}}>• Click to drill in</span></div>
          {[
            {severity:"critical",msg:"Terrence Hall OTP 87.2% — 15 passenger no-shows this month",time:"2m",driver:DRIVERS[8]},
            {severity:"critical",msg:"MAS OTP at 89.4% — below 92% threshold",time:"18m",fs:FUNDING_SOURCES[3]},
            {severity:"warning",msg:"James O'Brien avg wait 9.3 min — deadhead ratio 38%",time:"1h",driver:DRIVERS[6]},
            {severity:"warning",msg:"MTM OTP at 91.8% — approaching 93% minimum",time:"1h",fs:FUNDING_SOURCES[1]},
            {severity:"warning",msg:"Chris Patterson multiload at 41% — 11 pax no-shows",time:"2h",driver:DRIVERS[10]},
            {severity:"info",msg:"Vehicle Inspection Unit 3 expires in 7 days",time:"3h"},
            {severity:"info",msg:"Sofia Gutierrez promoted to Excellent — 96.5% OTP, 2.7 trips/hr",time:"4h",driver:DRIVERS[7]},
          ].map((a,i)=><div key={i} onClick={()=>{if(a.driver)setSelDriver(a.driver);else if(a.fs)setSelFunding(a.fs)}} style={{background:C.navyCard,borderRadius:10,padding:"12px 16px",border:`1px solid ${C.border}`,display:"flex",alignItems:"center",gap:12,borderLeft:`3px solid ${a.severity==="critical"?C.red:a.severity==="warning"?C.yellow:C.teal}`,cursor:a.driver||a.fs?"pointer":"default",transition:"background 0.15s"}} onMouseEnter={e=>{if(a.driver||a.fs)e.currentTarget.style.background=C.navyLight}} onMouseLeave={e=>e.currentTarget.style.background=C.navyCard}>
            <div style={{width:9,height:9,borderRadius:"50%",flexShrink:0,background:a.severity==="critical"?C.red:a.severity==="warning"?C.yellow:C.teal,boxShadow:`0 0 6px ${a.severity==="critical"?C.red:a.severity==="warning"?C.yellow:C.teal}55`}}/>
            <div style={{flex:1,fontSize:12,color:C.white}}>{a.msg}</div>
            <div style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:10,color:C.muted}}>{a.time}</span>{(a.driver||a.fs)&&<span style={{fontSize:10,color:C.teal}}>→</span>}</div>
          </div>)}
        </div>}
      </div>

      {/* PANELS */}
      {selDriver&&<DriverPanel d={selDriver}/>}
      {selFunding&&<FundingPanel fs={selFunding}/>}
      {selDay&&<DayPanel day={selDay}/>}
      {selNoShowPanel&&<NoShowPanel/>}
    </div>
  );
}
