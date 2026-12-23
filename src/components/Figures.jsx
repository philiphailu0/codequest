import React from 'react';

// Small teaching diagrams, drawn for CodeQuest. They take their colours from the unit (see .figure in ui.css).
const Text = ({ x, y, children, className = '', anchor = 'middle' }) => <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" className={className}>{children}</text>;
const Box = ({ x, y, w, h, r = 10, label, sub, className = '' }) => <g><rect x={x} y={y} width={w} height={h} rx={r} className={`f-box ${className}`}/>{label && <Text x={x + w / 2} y={y + h / 2 - (sub ? 8 : 0)}>{label}</Text>}{sub && <Text x={x + w / 2} y={y + h / 2 + 10} className="f-small">{sub}</Text>}</g>;
/** A line with an arrow head at its end (or at both ends). */
function Arrow({ points, both }) {
  const head = ([x, y], [px, py]) => { const a = Math.atan2(y - py, x - px), at = turn => `${x - 9 * Math.cos(a + turn)},${y - 9 * Math.sin(a + turn)}`; return <polygon points={`${x},${y} ${at(.45)} ${at(-.45)}`} className="f-head"/>; };
  return <g><polyline points={points.map(point => point.join(',')).join(' ')} className="f-line"/>{head(points.at(-1), points.at(-2))}{both && head(points[0], points[1])}</g>;
}
const Device = ({ x, y, label, server }) => <g>{server
  ? <><rect x={x - 17} y={y - 24} width="34" height="48" rx="6" className="f-fill"/><path d={`M${x - 9} ${y - 13}h18M${x - 9} ${y - 5}h18`} className="f-cut"/><circle cx={x} cy={y + 12} r="3" className="f-dot"/></>
  : <><rect x={x - 21} y={y - 17} width="42" height="29" rx="5" className="f-fill"/><path d={`M${x - 11} ${y + 18}h22`} className="f-line"/></>}
  {label && <Text x={x} y={y + (server ? 37 : 32)} className="f-small">{label}</Text>}</g>;
const Wire = ({ d }) => <path d={d} className="f-line"/>;

const FIGURES = {
  'flow-symbols': { size: [340, 238], alt: 'Flowchart symbols: rounded box for start and end, rectangle for a process, slanted box for input and output, diamond for a decision, arrow for the direction of flow.', draw: () => <>
    <rect x="18" y="8" width="104" height="36" rx="18" className="f-box"/><Text x={150} y={26} anchor="start">Start or end</Text>
    <rect x="18" y="56" width="104" height="36" className="f-box"/><Text x={150} y={74} anchor="start">Process: do something</Text>
    <polygon points="34,104 122,104 106,140 18,140" className="f-box"/><Text x={150} y={122} anchor="start">Input or output</Text>
    <polygon points="70,150 122,174 70,198 18,174" className="f-box"/><Text x={150} y={174} anchor="start">Decision: yes or no</Text>
    <Arrow points={[[18, 221], [122, 221]]}/><Text x={150} y={221} anchor="start">Direction of flow</Text></> },
  'flow-loop': { size: [340, 384], alt: 'Flowchart that sets count to 1, displays it, adds 1, and repeats until count is greater than 5.', draw: () => <>
    <rect x="80" y="6" width="100" height="34" rx="17" className="f-box"/><Text x={130} y={23}>Start</Text><Arrow points={[[130, 40], [130, 62]]}/>
    <Box x={55} y={62} w={150} h={38} r={0} label="count = 1"/><Arrow points={[[130, 100], [130, 132]]}/>
    <polygon points="72,132 218,132 188,170 42,170" className="f-box"/><Text x={130} y={151}>Display count</Text><Arrow points={[[130, 170], [130, 194]]}/>
    <Box x={48} y={194} w={164} h={38} r={0} label="count = count + 1"/><Arrow points={[[130, 232], [130, 254]]}/>
    <polygon points="130,254 216,291 130,328 44,291" className="f-box"/><Text x={130} y={291}>count &gt; 5?</Text>
    <Arrow points={[[216, 291], [288, 291], [288, 116], [130, 116]]}/><Text x={240} y={279} className="f-small">No</Text>
    <Arrow points={[[130, 328], [130, 346]]}/><Text x={148} y={336} className="f-small" anchor="start">Yes</Text><rect x="80" y="346" width="100" height="34" rx="17" className="f-box"/><Text x={130} y={363}>End</Text></> },
  ipo: { size: [340, 150], alt: 'Input goes to process, process goes to output. Storage is connected to process in both directions.', draw: () => <>
    <Box x={4} y={16} w={92} h={46} label="Input"/><Box x={124} y={16} w={92} h={46} label="Process" className="f-strong"/><Box x={244} y={16} w={92} h={46} label="Output"/>
    <Arrow points={[[96, 39], [124, 39]]}/><Arrow points={[[216, 39], [244, 39]]}/><Arrow both points={[[170, 62], [170, 100]]}/><Box x={124} y={100} w={92} h={42} label="Storage"/></> },
  'cpu-parts': { size: [340, 262], alt: 'The CPU contains the control unit, the arithmetic logic unit and registers. Address, data and control buses connect it to main memory.', draw: () => <>
    <rect x="4" y="4" width="332" height="128" rx="16" className="f-soft"/><Text x={20} y={22} anchor="start" className="f-bold">CPU</Text>
    <Box x={16} y={40} w={96} h={78} label="Control" sub="unit"/><Box x={122} y={40} w={96} h={78} label="ALU" sub="sums and logic"/><Box x={228} y={40} w={96} h={78} label="Registers" sub="tiny, fastest"/>
    <Arrow points={[[64, 132], [64, 206]]}/><Arrow both points={[[170, 132], [170, 206]]}/><Arrow both points={[[276, 132], [276, 206]]}/>
    <Text x={72} y={168} anchor="start" className="f-small">address bus</Text><Text x={178} y={168} anchor="start" className="f-small">data bus</Text><Text x={284} y={161} anchor="start" className="f-small">control</Text><Text x={284} y={176} anchor="start" className="f-small">bus</Text>
    <Box x={4} y={206} w={332} h={48} r={14} label="Main memory (RAM)" className="f-strong"/></> },
  'fde-cycle': { size: [340, 226], alt: 'A cycle: fetch the next instruction from memory, decode what it means, execute it, then fetch again.', draw: () => <>
    <Box x={110} y={6} w={120} h={52} label="1. Fetch" sub="get the instruction" className="f-strong"/><Box x={204} y={156} w={134} h={52} label="2. Decode" sub="work out its meaning"/><Box x={4} y={156} w={124} h={52} label="3. Execute" sub="carry it out"/>
    <Arrow points={[[222, 58], [274, 156]]}/><Arrow points={[[204, 182], [128, 182]]}/><Arrow points={[[66, 156], [118, 58]]}/></> },
  bitmap: { size: [340, 172], alt: 'A six by six pixel picture beside its bits. A dark pixel is 1 and a light pixel is 0.', draw: () => { const rows = ['001100', '011110', '110011', '111111', '110011', '110011']; return <>{rows.map((row, y) => [...row].map((bit, x) => <React.Fragment key={`${x}-${y}`}><rect x={6 + x * 26} y={8 + y * 26} width="25" height="25" className={bit === '1' ? 'f-fill' : 'f-empty'}/><Text x={201 + x * 23} y={21 + y * 26} className={bit === '1' ? 'f-bold f-code' : 'f-code f-faint'}>{bit}</Text></React.Fragment>))}</>; } },
  'sound-samples': { size: [340, 178], alt: 'A smooth sound wave measured at regular times. Each measurement is stored as a number.', draw: () => { const wave = x => 78 - 50 * Math.sin((x - 28) / 46), xs = Array.from({ length: 11 }, (_, i) => 28 + i * 29); return <>
    <path d="M28 8V146H332" className="f-line f-thin"/>{xs.slice(1).map(x => <path key={x} d={`M${x} 146V${wave(x)}`} className="f-line f-dash"/>)}
    <path d={`M${Array.from({ length: 76 }, (_, i) => { const x = 28 + i * 4; return `${x} ${wave(x).toFixed(1)}`; }).join('L')}`} className="f-line"/>
    {xs.map(x => <circle key={x} cx={x} cy={wave(x)} r="5" className="f-fill"/>)}<Text x={180} y={164} className="f-small">time (one sample at each line)</Text><g transform="rotate(-90 13 78)"><Text x={13} y={78} className="f-small">loudness</Text></g></>; } },
  'net-bus': { size: [340, 176], alt: 'Bus topology: every device joins one shared cable with a terminator at each end.', draw: () => <>
    <path d="M22 88H318" className="f-line f-thick"/><rect x="12" y="76" width="12" height="24" rx="3" className="f-fill"/><rect x="316" y="76" width="12" height="24" rx="3" className="f-fill"/>
    <Wire d="M75 46V88M170 46V88M265 46V88M122 88V126M218 88V126"/><Device x={75} y={28}/><Device x={170} y={28}/><Device x={265} y={28}/><Device x={122} y={143}/><Device x={218} y={143}/><Text x={318} y={114} anchor="end" className="f-small">terminator</Text></> },
  'net-ring': { size: [340, 214], alt: 'Ring topology: each device joins the next one, making a loop. Data travels round the ring.', draw: () => <>
    <circle cx="170" cy="106" r="76" className="f-line"/><Device x={170} y={30}/><Device x={246} y={106}/><Device x={170} y={182}/><Device x={94} y={106}/><Arrow points={[[222, 50], [227, 56]]}/><Arrow points={[[118, 162], [113, 156]]}/></> },
  'net-star': { size: [340, 206], alt: 'Star topology: every device has its own cable to a central switch.', draw: () => <>
    <Wire d="M170 102L70 34M170 102L270 34M170 102L70 170M170 102L270 170M170 102V26"/><rect x="132" y="84" width="76" height="36" rx="9" className="f-box f-strong"/><Text x={170} y={102}>Switch</Text><Device x={70} y={34}/><Device x={270} y={34}/><Device x={170} y={26}/><Device x={70} y={174}/><Device x={270} y={174}/></> },
  'net-mesh': { size: [340, 206], alt: 'Mesh topology: devices join to several others, so there is more than one route between them.', draw: () => <>
    <Wire d="M170 26L64 92L104 180L236 180L276 92ZM170 26L104 180M170 26L236 180M64 92H276M64 92L236 180M276 92L104 180"/><Device x={170} y={28}/><Device x={64} y={92}/><Device x={276} y={92}/><Device x={104} y={180}/><Device x={236} y={180}/></> },
  'client-server': { size: [340, 190], alt: 'Three clients send requests to one server and get responses back.', draw: () => <>
    <Arrow both points={[[150, 58], [76, 126]]}/><Arrow both points={[[170, 66], [170, 126]]}/><Arrow both points={[[190, 58], [264, 126]]}/><Device server x={170} y={32}/><Text x={196} y={30} anchor="start" className="f-bold">Server</Text>{[60, 170, 280].map(x => <Device key={x} x={x} y={146} label="client"/>)}</> },
  'peer-to-peer': { size: [340, 176], alt: 'Four equal computers. Each one is linked directly to the others and shares its own files.', draw: () => <>
    <Wire d="M80 34H260V134H80ZM80 34L260 134M260 34L80 134"/>{[[80, 34], [260, 34], [80, 134], [260, 134]].map(([x, y]) => <Device key={`${x}${y}`} x={x} y={y} label="peer"/>)}</> },
  'tcpip-layers': { size: [340, 226], alt: 'Four layers from top to bottom: application, transport, network, data link. Data goes down the layers when sent and up when received.', draw: () => <>
    {[['Application', 'HTTP, FTP, email'], ['Transport', 'TCP: splits into packets'], ['Network', 'IP: adds addresses'], ['Data link', 'Ethernet, Wi-Fi']].map(([label, sub], i) => <Box key={label} x={62} y={4 + i * 56} w={216} h={48} label={label} sub={sub} className={i % 2 ? '' : 'f-strong'}/>)}
    <Arrow points={[[34, 10], [34, 214]]}/><Arrow points={[[306, 214], [306, 10]]}/><g transform="rotate(-90 16 112)"><Text x={16} y={112} className="f-small">sending</Text></g><g transform="rotate(90 325 112)"><Text x={325} y={112} className="f-small">receiving</Text></g></> },
  'hard-disk': { size: [340, 200], alt: 'A hard disk: a spinning platter with tracks, and an arm with a read and write head that moves across it.', draw: () => <>
    <circle cx="128" cy="100" r="90" className="f-soft"/>{[72, 54, 36].map(r => <circle key={r} cx="128" cy="100" r={r} className="f-line f-thin"/>)}<circle cx="128" cy="100" r="13" className="f-fill"/>
    <path d="M286 160L176 74" className="f-line f-thick"/><circle cx="286" cy="160" r="14" className="f-fill"/><rect x="164" y="62" width="22" height="16" rx="4" transform="rotate(38 175 70)" className="f-fill"/>
    <Text x={236} y={34} anchor="start" className="f-small">platter</Text><Wire d="M230 34L202 52"/><Text x={236} y={84} anchor="start" className="f-small">read/write head</Text><Wire d="M232 84L194 76"/><Text x={286} y={186} className="f-small">arm</Text></> },
};

export const figureNames = Object.keys(FIGURES);
export default function Figure({ name }) {
  const figure = FIGURES[name];
  if (!figure) return null;
  return <figure className="figure"><svg viewBox={`-2 -2 ${figure.size[0] + 4} ${figure.size[1] + 4}`} role="img" aria-label={figure.alt}>{figure.draw()}</svg></figure>;
}
