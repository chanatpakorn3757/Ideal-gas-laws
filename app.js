document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. ระบบเปลี่ยน THEME ร่วมกันทั้งเครือข่าย SEIKO
  // ==========================================
  const themes = [
    { id: 'abyssal',  label: 'ABYSSAL' },
    { id: 'phosphor', label: 'PHOSPHOR' },
    { id: 'amber',    label: 'AMBER CRT' },
    { id: 'titanium', label: 'TITANIUM' }
  ];

  let currentThemeIdx = 0;
  const savedThemeId = localStorage.getItem('seiko_labs_theme');
  if (savedThemeId) {
    const idx = themes.findIndex(t => t.id === savedThemeId);
    if (idx !== -1) currentThemeIdx = idx;
  }

  function applyTheme(idx) {
    const t = themes[idx];
    document.documentElement.setAttribute('data-theme', t.id);
    document.getElementById('themeLabel').textContent = t.label;
    localStorage.setItem('seiko_labs_theme', t.id);
  }

  document.getElementById('themeBtn').addEventListener('click', () => {
    currentThemeIdx = (currentThemeIdx + 1) % themes.length;
    applyTheme(currentThemeIdx);
  });
  applyTheme(currentThemeIdx);

  // ==========================================
  // 2. ข้อมูลกฎของแก๊สระดับ IJSO (8 โมดูล)
  // ==========================================
  const R_CONST = 0.0821; // atm·L / (mol·K)

  const lawsData = {
    mole: {
      tag: 'MOLE & STOICHIOMETRY AT STP (0°C, 1 atm)',
      kicker: 'พื้นฐานการคำนวณปริมาณสารสัมพันธ์ของแก๊ส',
      title: 'การคำนวณหาโมล (n) และมวลโมเลกุล (MW)',
      explanation: 'โมล (Mole, สัญลักษณ์ n) คือหน่วยนับจำนวนอนุภาคทางเคมี โดยแก๊สใดๆ จำนวน 1 โมล จะมีอนุภาคเท่ากับเลขอาโวกาโดร (6.02 × 10²³ โมเลกุล) และถ้าวัดปริมาตรที่สภาวะมาตรฐาน STP (อุณหภูมิ 0°C หรือ 273 K และความดัน 1 atm) แก๊สทุกชนิด 1 โมลจะมีปริมาตรเท่ากับ 22.4 ลิตรเสมอ ส่วนมวลโมเลกุล (Molecular Weight, MW) คือผลรวมมวลอะตอมของธาตุในสูตรโมเลกุล (หน่วย g/mol)',
      formulaStd: 'n = G / MW  =  V_STP / 22.4 L  =  N / (6.02 × 10²³)',
      formulaThai: 'คำแปลสูตร: จำนวนโมล (n) = มวลสารเป็นกรัม (G) ÷ มวลโมเลกุล (MW) = ปริมาตรแก๊สที่ STP (ลิตร) ÷ 22.4 = จำนวนโมเลกุล (N) ÷ (6.02 × 10²³)',
      units: [
        { name: 'G (มวลสาร)', desc: 'หน่วยเป็นกรัม (g)' },
        { name: 'MW (มวลโมเลกุล)', desc: 'หน่วย g/mol เช่น O₂ = 32, CO₂ = 44' },
        { name: 'V_STP (ปริมาตร)', desc: 'ใช้ 22.4 L/mol ได้เฉพาะที่ 0°C, 1 atm เท่านั้น!' }
      ],
      tip: 'ข้อควรระวังระดับ IJSO: สูตร V / 22.4 ใช้ได้เฉพาะที่สภาวะ STP (0°C, 1 atm) เท่านั้น ถ้าโจทย์บอกอุณหภูมิห้อง (25°C) ต้องใช้สูตร PV = nRT แทน!'
    },
    boyle: {
      tag: "BOYLE'S LAW • T และ n คงที่",
      kicker: 'ความสัมพันธ์ระหว่างความดัน (P) และปริมาตร (V)',
      title: "กฎของบอยล์ (Boyle's Law)",
      explanation: 'เมื่ออุณหภูมิ (T) และจำนวนโมล (n) ของแก๊สคงที่ ความดันของแก๊ส (P) จะแปรผกผันกับปริมาตร (V) กล่าวคือ เมื่อกดลูกสูบให้ปริมาตรลดลงครึ่งหนึ่ง โมเลกุลแก๊สจะอยู่ชิดกันมากขึ้นและชนผนังภาชนะถี่ขึ้นเป็น 2 เท่า ทำให้ความดันเพิ่มขึ้นเป็น 2 เท่า',
      formulaStd: 'P₁V₁ = P₂V₂    (เมื่อ T และ n คงที่)',
      formulaThai: 'คำแปลสูตร: ความดันเริ่มต้น (P₁) × ปริมาตรเริ่มต้น (V₁) = ความดันหลังเปลี่ยน (P₂) × ปริมาตรหลังเปลี่ยน (V₂) [หน่วย P และ V ต้องเหมือนกันทั้ง 2 ข้าง]',
      units: [
        { name: 'ความดัน (P)', desc: '1 atm = 760 mmHg = 760 torr = 101.325 kPa' },
        { name: 'ปริมาตร (V)', desc: '1 L (ลิตร) = 1 dm³ = 1,000 mL = 1,000 cm³' }
      ],
      tip: 'การประยุกต์ใช้: การหายใจเข้า-ออกของปอดมนุษย์ และฟองอากาศใต้น้ำที่ขยายขนาดใหญ่ขึ้นเมื่อลอยสู่ผิวน้ำเพราะความดันน้ำลดลง'
    },
    charles: {
      tag: "CHARLES'S LAW • P และ n คงที่",
      kicker: 'ความสัมพันธ์ระหว่างปริมาตร (V) และอุณหภูมิเคลวิน (T)',
      title: "กฎของชาร์ล (Charles's Law)",
      explanation: 'เมื่อความดัน (P) และจำนวนโมล (n) ของแก๊สคงที่ ปริมาตรของแก๊ส (V) จะแปรผันตรงกับอุณหภูมิสัมบูรณ์ในหน่วยเคลวิน (T) เมื่อให้ความร้อนแก่กระบอกสูบที่ลูกสูบเคลื่อนที่ได้อิสระ อนุภาคแก๊สจะเคลื่อนที่เร็วขึ้นและดันให้ลูกสูบขยายตัวจนความดันภายในเท่ากับภายนอก',
      formulaStd: 'V₁ / T₁ = V₂ / T₂    โดย T(K) = t(°C) + 273',
      formulaThai: 'คำแปลสูตร: ปริมาตรเริ่มต้น (V₁) ÷ อุณหภูมิเคลวินเริ่มต้น (T₁) = ปริมาตรหลังเปลี่ยน (V₂) ÷ อุณหภูมิเคลวินหลังเปลี่ยน (T₂)',
      units: [
        { name: 'อุณหภูมิสัมบูรณ์ (T)', desc: 'ต้องเปลี่ยน °C เป็น เคลวิน (K) เสมอ โดยบวก 273 (หรือ 273.15)' },
        { name: 'จุดศูนย์สัมบูรณ์', desc: '0 K (−273°C) คืออุณหภูมิที่แก๊สอุดมคติมีปริมาตรเป็นศูนย์' }
      ],
      tip: 'กับดักข้อสอบ IJSO: ห้ามแทนค่าอุณหภูมิเป็นองศาเซลเซียส (°C) ลงในสูตรโดยตรงเด็ดขาด! เช่น จาก 27°C (300 K) เพิ่มเป็น 327°C (600 K) ปริมาตรจะเพิ่มเป็น 2 เท่า (ไม่ใช่ 12 เท่า)'
    },
    gaylussac: {
      tag: "GAY-LUSSAC'S LAW • V และ n คงที่",
      kicker: 'ความสัมพันธ์ระหว่างความดัน (P) และอุณหภูมิเคลวิน (T)',
      title: "กฎของเกย์-ลูสแซก (Gay-Lussac's Law)",
      explanation: 'เมื่อปริมาตรภาชนะ (V) คงที่ (เช่น ถังแก๊สเหล็กหรือกระป๋องสเปรย์ปิดสนิท) และจำนวนโมล (n) คงที่ ความดันของแก๊ส (P) จะแปรผันตรงกับอุณหภูมิสัมบูรณ์ในหน่วยเคลวิน (T) เพราะเมื่ออุณหภูมิสูงขึ้น พลังงานจลน์เฉลี่ยของอนุภาคเพิ่มขึ้น ทำให้ชนผนังภาชนะแรงขึ้น',
      formulaStd: 'P₁ / T₁ = P₂ / T₂    (เมื่อ V และ n คงที่)',
      formulaThai: 'คำแปลสูตร: ความดันเริ่มต้น (P₁) ÷ อุณหภูมิเคลวินเริ่มต้น (T₁) = ความดันหลังเปลี่ยน (P₂) ÷ อุณหภูมิเคลวินหลังเปลี่ยน (T₂)',
      units: [
        { name: 'ความดัน (P)', desc: 'นิยมใช้หน่วย atm หรือ mmHg (ต้องเป็นหน่วยเดียวกันทั้ง P₁ และ P₂)' },
        { name: 'อุณหภูมิ (T)', desc: 'หน่วยเคลวิน (K) = °C + 273' }
      ],
      tip: 'การประยุกต์ใช้: เหตุผลที่ห้ามโยนกระป๋องสเปรย์เข้ากองไฟ และแรงดันลมยางรถยนต์ที่สูงขึ้นหลังจากวิ่งทางไกลเพราะยางร้อน'
    },
    combined: {
      tag: 'COMBINED GAS LAW • n คงที่ (มวลแก๊สไม่รั่วไหล)',
      kicker: 'รวมกฎของบอยล์ ชาร์ล และเกย์-ลูสแซก เข้าด้วยกัน',
      title: 'กฎรวมแก๊ส (Combined Gas Law)',
      explanation: 'ใช้คำนวณเมื่อแก๊สจำนวนหนึ่ง (จำนวนโมล n คงที่ ไม่มีการเติมหรือรั่วไหล) มีการเปลี่ยนแปลงทั้งความดัน (P) ปริมาตร (V) และอุณหภูมิ (T) ไปพร้อมกันในคราวเดียว',
      formulaStd: '(P₁V₁) / T₁ = (P₂V₂) / T₂    (เมื่อ n คงที่)',
      formulaThai: 'คำแปลสูตร: (ความดัน₁ × ปริมาตร₁) ÷ อุณหภูมิเคลวิน₁ = (ความดัน₂ × ปริมาตร₂) ÷ อุณหภูมิเคลวิน₂',
      units: [
        { name: 'P₁, P₂', desc: 'หน่วยเดียวกัน (atm, mmHg, Pa)' },
        { name: 'V₁, V₂', desc: 'หน่วยเดียวกัน (L, mL, cm³)' },
        { name: 'T₁, T₂', desc: 'ต้องเป็นหน่วยเคลวิน (K) เท่านั้น' }
      ],
      tip: 'เทคนิคจำง่าย: จำแค่สูตรเดียวคือ P₁V₁/T₁ = P₂V₂/T₂ ถ้าโจทย์บอกว่าตัวแปรไหนคงที่ ให้ตัดตัวแปรนั้นออกจากสมการ จะได้กฎย่อยทั้ง 3 ข้อทันที!'
    },
    avogadro: {
      tag: "AVOGADRO'S LAW • P และ T คงที่",
      kicker: 'ความสัมพันธ์ระหว่างปริมาตร (V) และจำนวนโมล (n)',
      title: "กฎของอาโวกาโดร (Avogadro's Law)",
      explanation: 'เมื่อความดัน (P) และอุณหภูมิ (T) คงที่ ปริมาตรของแก๊ส (V) จะแปรผันตรงกับจำนวนโมล (n) หรือจำนวนโมเลกุลของแก๊ส โดยไม่ขึ้นกับชนิดของแก๊ส เช่น การเป่าลูกโป่ง ยิ่งเป่าจำนวนโมเลกุลอากาศเข้าไปมาก ลูกโป่งยิ่งพองใหญ่ขึ้นตามสัดส่วน',
      formulaStd: 'V₁ / n₁ = V₂ / n₂    (เมื่อ P และ T คงที่)',
      formulaThai: 'คำแปลสูตร: ปริมาตรเริ่มต้น (V₁) ÷ จำนวนโมลเริ่มต้น (n₁) = ปริมาตรหลังเปลี่ยน (V₂) ÷ จำนวนโมลหลังเปลี่ยน (n₂)',
      units: [
        { name: 'V (ปริมาตร)', desc: 'ลิตร (L) หรือ ลูกบาศก์เซนติเมตร (cm³)' },
        { name: 'n (จำนวนโมล)', desc: 'โมล (mol) หรือใช้สัดส่วนมวล (G₁/MW) แทนได้' }
      ],
      tip: 'ความสำคัญในปฏิกิริยาเคมี: ที่ P และ T เดียวกัน อัตราส่วนปริมาตรของแก๊สที่ทำปฏิกิริยากันจะเท่ากับอัตราส่วนเลขดุลสมการ (จำนวนโมล) ทันที'
    },
    ideal: {
      tag: 'IDEAL GAS EQUATION • R = 0.0821 atm·L / (mol·K)',
      kicker: 'สมการรวมทุกตัวแปรของแก๊สสมบูรณ์แบบ',
      title: 'กฎของแก๊สสมบูรณ์แบบ (Ideal Gas Law)',
      explanation: 'เกิดจากการรวมกฎของบอยล์ ชาร์ล และอาโวกาโดรเข้าด้วยกัน ทำให้สามารถคำนวณหาความดัน (P) ปริมาตร (V) จำนวนโมล (n) หรืออุณหภูมิ (T) ของแก๊สในสภาวะใดๆ ได้โดยไม่ต้องเปรียบเทียบ 2 สภาวะ โดยเชื่อมด้วยค่าคงที่ของแก๊ส (R)',
      formulaStd: 'PV = nRT    หรือ    PV = (G / MW)RT    หรือ    PM = dRT',
      formulaThai: 'คำแปลสูตร: ความดัน (atm) × ปริมาตร (L) = จำนวนโมล (mol) × 0.0821 × อุณหภูมิ (K) • และสูตรหาความหนาแน่น: ความดัน × มวลโมเลกุล = ความหนาแน่น (g/L) × R × T',
      units: [
        { name: 'ค่าคงที่ R', desc: '0.0821 (atm · L) / (mol · K) หรือ 8.314 J / (mol · K)' },
        { name: 'บังคับหน่วยเมื่อใช้ 0.0821', desc: 'P ต้องเป็น atm | V ต้องเป็น L | T ต้องเป็น K เท่านั้น!' }
      ],
      tip: 'สูตรลัดออกสอบบ่อย: PM = dRT (เมื่อ M = มวลโมเลกุล g/mol, d = ความหนาแน่น g/L) ใช้หามวลโมเลกุลของแก๊สปริศนาได้เร็วมาก'
    },
    dalton: {
      tag: "DALTON'S LAW OF PARTIAL PRESSURES",
      kicker: 'ความดันรวมของแก๊สผสมที่ไม่ทำปฏิกิริยากัน',
      title: "กฎความดันย่อยของดอลตัน (Dalton's Law)",
      explanation: 'ในภาชนะปิดที่บรรจุแก๊สผสมหลายชนิดที่ไม่ทำปฏิกิริยาเคมีกัน ความดันรวมของแก๊สผสม (P_total) จะเท่ากับผลบวกของความดันย่อย (Partial Pressure) ของแก๊สแต่ละชนิดเสมือนว่าแก๊สนั้นอยู่ตามลำพังในภาชนะเดียวกัน โดยความดันย่อยของแก๊สแต่ละตัวขึ้นอยู่กับ "เศษส่วนโมล (Mole Fraction, X)" ของแก๊สนั้น',
      formulaStd: 'P_total = P_A + P_B + P_C    และ    P_i = X_i · P_total = (n_i / n_total) · P_total',
      formulaThai: 'คำแปลสูตร: ความดันรวม = ความดันย่อยแก๊ส A + แก๊ส B + แก๊ส C • ความดันย่อยของแก๊ส i = (จำนวนโมลแก๊ส i ÷ จำนวนโมลรวมทั้งหมด) × ความดันรวม',
      units: [
        { name: 'เศษส่วนโมล (X_i)', desc: 'X_i = n_i / n_total (ไม่มีหน่วย และผลรวม X ทุกตัว = 1)' },
        { name: 'การเก็บแก๊สเหนือน้ำ', desc: 'P_total = P_gas + P_ไอน้ำอิ่มตัว (ต้องลบความดันไอน้ำออกเสมอ)' }
      ],
      tip: 'จุดออกสอบ IJSO: เวลาเก็บแก๊ส O₂ หรือ H₂ ด้วยวิธีแทนที่น้ำ ความดันที่วัดได้จะเป็นความดันรวม ต้องนำความดันไอน้ำที่อุณหภูมินั้นมาลบออกก่อนคำนวณโมลแก๊ส!'
    }
  };

  // ข้อมูลแก๊สตัวอย่างสำหรับโหมด Mole
  const gasSpecies = [
    { id: 'H2',  name: 'แก๊สไฮโดรเจน (H₂)', mw: 2,  color: '#38bdf8' },
    { id: 'He',  name: 'แก๊สฮีเลียม (He)',   mw: 4,  color: '#f472b6' },
    { id: 'CH4', name: 'แก๊สมีเทน (CH₄)',    mw: 16, color: '#fbbf24' },
    { id: 'O2',  name: 'แก๊สออกซิเจน (O₂)',  mw: 32, color: '#4ade80' },
    { id: 'CO2', name: 'แก๊สคาร์บอนไดออกไซด์ (CO₂)', mw: 44, color: '#c084fc' }
  ];

  // สถานะตัวแปรจำลอง
  let currentLaw = 'mole';
  let simState = {
    gasIdx: 3, // O2
    massG: 32, // g
    P: 1.0,    // atm
    V: 22.4,   // L
    T: 273,    // K (0°C)
    n: 1.0,    // mol
    nA: 1.0,   // Dalton He
    nB: 2.0,   // Dalton N2
    nC: 1.0    // Dalton O2
  };

  const canvas = document.getElementById('gasCanvas');
  const ctx = canvas.getContext('2d');
  const dynamicControls = document.getElementById('dynamicControls');
  const liveCalcOutput = document.getElementById('liveCalcOutput');
  const liveReadoutBadge = document.getElementById('liveReadoutBadge');

  // สร้างอนุภาคแก๊สเคลื่อนที่บน Canvas
  const particles = [];
  for (let i = 0; i < 65; i++) {
    particles.push({
      rx: Math.random(),
      ry: Math.random(),
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      group: i % 3
    });
  }

  function buildControlsForLaw(law) {
    dynamicControls.innerHTML = '';

    if (law === 'mole') {
      const selRow = document.createElement('div');
      selRow.className = 'ctrl-row';
      selRow.innerHTML = `<label>ชนิดแก๊ส (MW):</label><select id="gasTypeSelect">${gasSpecies.map((g, idx) => `<option value="${idx}" ${idx === simState.gasIdx ? 'selected' : ''}>${g.name} — MW = ${g.mw} g/mol</option>`).join('')}</select>`;
      dynamicControls.appendChild(selRow);

      addSlider('มวลของแก๊ส (G):', 2, 132, 1, simState.massG, ' g', (val) => {
        simState.massG = Number(val);
        updateCalculation();
      });

      document.getElementById('gasTypeSelect').addEventListener('change', (e) => {
        simState.gasIdx = Number(e.target.value);
        updateCalculation();
      });
    } else if (law === 'boyle') {
      // P1*V1 = 24 atm·L คงที่ (T = 293 K, n = 1 mol)
      simState.V = 24.0;
      simState.P = 1.0;
      simState.T = 293;
      simState.n = 1.0;
      addSlider('ปริมาตรกระบอกสูบ (V):', 6, 48, 0.5, simState.V, ' L', (val) => {
        simState.V = Number(val);
        simState.P = 24.0 / simState.V;
        updateCalculation();
      });
    } else if (law === 'charles') {
      // P = 1 atm, n = 1 mol คงที่ -> V = nRT/P
      simState.P = 1.0;
      simState.n = 1.0;
      simState.T = 300;
      simState.V = (simState.n * R_CONST * simState.T) / simState.P;
      addSlider('อุณหภูมิ (t °C):', -73, 327, 5, simState.T - 273, ' °C', (val) => {
        simState.T = Number(val) + 273;
        simState.V = (simState.n * R_CONST * simState.T) / simState.P;
        updateCalculation();
      });
    } else if (law === 'gaylussac') {
      // V = 22.4 L, n = 1 mol คงที่ -> P = nRT/V
      simState.V = 22.4;
      simState.n = 1.0;
      simState.T = 273;
      simState.P = (simState.n * R_CONST * simState.T) / simState.V;
      addSlider('อุณหภูมิถังปิด (t °C):', -73, 327, 5, simState.T - 273, ' °C', (val) => {
        simState.T = Number(val) + 273;
        simState.P = (simState.n * R_CONST * simState.T) / simState.V;
        updateCalculation();
      });
    } else if (law === 'combined') {
      simState.V = 20.0;
      simState.T = 300;
      simState.n = 1.0;
      simState.P = (simState.n * R_CONST * simState.T) / simState.V;
      addSlider('ปริมาตร (V₂):', 8, 40, 1, simState.V, ' L', (val) => {
        simState.V = Number(val);
        simState.P = (simState.n * R_CONST * simState.T) / simState.V;
        updateCalculation();
      });
      addSlider('อุณหภูมิ (t₂ °C):', -23, 277, 5, simState.T - 273, ' °C', (val) => {
        simState.T = Number(val) + 273;
        simState.P = (simState.n * R_CONST * simState.T) / simState.V;
        updateCalculation();
      });
    } else if (law === 'avogadro') {
      // P = 1 atm, T = 273 K คงที่ -> V = 22.4 * n
      simState.P = 1.0;
      simState.T = 273;
      simState.n = 1.0;
      simState.V = 22.4 * simState.n;
      addSlider('จำนวนโมลแก๊ส (n):', 0.25, 2.5, 0.05, simState.n, ' mol', (val) => {
        simState.n = Number(val);
        simState.V = 22.4 * simState.n;
        updateCalculation();
      });
    } else if (law === 'ideal') {
      simState.n = 1.5;
      simState.V = 25.0;
      simState.T = 298;
      simState.P = (simState.n * R_CONST * simState.T) / simState.V;
      addSlider('จำนวนโมล (n):', 0.5, 4.0, 0.1, simState.n, ' mol', (val) => {
        simState.n = Number(val);
        simState.P = (simState.n * R_CONST * simState.T) / simState.V;
        updateCalculation();
      });
      addSlider('ปริมาตรภาชนะ (V):', 10, 50, 1, simState.V, ' L', (val) => {
        simState.V = Number(val);
        simState.P = (simState.n * R_CONST * simState.T) / simState.V;
        updateCalculation();
      });
      addSlider('อุณหภูมิ (t °C):', 0, 250, 5, simState.T - 273, ' °C', (val) => {
        simState.T = Number(val) + 273;
        simState.P = (simState.n * R_CONST * simState.T) / simState.V;
        updateCalculation();
      });
    } else if (law === 'dalton') {
      simState.V = 22.4;
      simState.T = 273;
      simState.nA = 1.0;
      simState.nB = 2.0;
      simState.nC = 1.0;
      addSlider('โมลแก๊ส A (He - ฟ้า):', 0, 3, 0.2, simState.nA, ' mol', (val) => {
        simState.nA = Number(val);
        updateCalculation();
      });
      addSlider('โมลแก๊ส B (N₂ - เขียว):', 0, 3, 0.2, simState.nB, ' mol', (val) => {
        simState.nB = Number(val);
        updateCalculation();
      });
      addSlider('โมลแก๊ส C (O₂ - ส้ม):', 0, 3, 0.2, simState.nC, ' mol', (val) => {
        simState.nC = Number(val);
        updateCalculation();
      });
    }
  }

  function addSlider(label, min, max, step, val, unit, onChange) {
    const row = document.createElement('div');
    row.className = 'ctrl-row';
    const id = 'sl_' + Math.random().toString(36).slice(2, 7);
    row.innerHTML = `
      <label for="${id}">${label}</label>
      <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}">
      <span class="ctrl-val" id="${id}_val">${val}${unit}</span>
    `;
    dynamicControls.appendChild(row);
    const input = document.getElementById(id);
    const valSpan = document.getElementById(id + '_val');
    input.addEventListener('input', () => {
      valSpan.textContent = `${input.value}${unit}`;
      onChange(input.value);
    });
  }

  function updateCalculation() {
    if (currentLaw === 'mole') {
      const g = gasSpecies[simState.gasIdx];
      const mol = simState.massG / g.mw;
      const vStp = mol * 22.4;
      const molecules = (mol * 6.02).toFixed(2);
      simState.n = mol;
      simState.V = vStp;
      simState.P = 1.0;
      simState.T = 273;
      liveReadoutBadge.textContent = `n = ${mol.toFixed(2)} mol | V_STP = ${vStp.toFixed(2)} L`;
      liveCalcOutput.innerHTML =
        `<strong>${g.name}</strong> (MW = ${g.mw} g/mol)<br>` +
        `• จำนวนโมล (n) = ${simState.massG} ÷ ${g.mw} = <strong>${mol.toFixed(3)} mol</strong><br>` +
        `• ปริมาตรที่ STP (V) = ${mol.toFixed(3)} × 22.4 = <strong>${vStp.toFixed(2)} L</strong><br>` +
        `• จำนวนโมเลกุล (N) = <strong>${molecules} × 10²³ โมเลกุล</strong>`;
    } else if (currentLaw === 'boyle') {
      const mmHg = (simState.P * 760).toFixed(0);
      liveReadoutBadge.textContent = `P = ${simState.P.toFixed(2)} atm | V = ${simState.V.toFixed(1)} L`;
      liveCalcOutput.innerHTML =
        `ค่าคงที่ P₁V₁ = <strong>24.0 atm·L</strong> (ที่ T = 293 K คงที่)<br>` +
        `• เมื่อปริมาตร V = <strong>${simState.V.toFixed(1)} L</strong> → ความดัน P = 24.0 ÷ ${simState.V.toFixed(1)} = <strong>${simState.P.toFixed(2)} atm</strong> (${mmHg} mmHg)`;
    } else if (currentLaw === 'charles') {
      const celsius = simState.T - 273;
      liveReadoutBadge.textContent = `V = ${simState.V.toFixed(2)} L | T = ${simState.T} K (${celsius}°C)`;
      liveCalcOutput.innerHTML =
        `ความดันคงที่ P = 1.00 atm, n = 1.00 mol<br>` +
        `• อุณหภูมิ T = ${celsius}°C + 273 = <strong>${simState.T} K</strong> → ปริมาตร V = <strong>${simState.V.toFixed(2)} L</strong>`;
    } else if (currentLaw === 'gaylussac') {
      const celsius = simState.T - 273;
      liveReadoutBadge.textContent = `P = ${simState.P.toFixed(2)} atm | T = ${simState.T} K (${celsius}°C)`;
      liveCalcOutput.innerHTML =
        `ปริมาตรถังคงที่ V = 22.4 L, n = 1.00 mol<br>` +
        `• อุณหภูมิ T = ${celsius}°C + 273 = <strong>${simState.T} K</strong> → ความดัน P = <strong>${simState.P.toFixed(2)} atm</strong> (${(simState.P * 760).toFixed(0)} mmHg)`;
    } else if (currentLaw === 'combined') {
      const celsius = simState.T - 273;
      liveReadoutBadge.textContent = `P₂ = ${simState.P.toFixed(2)} atm | V₂ = ${simState.V} L | T₂ = ${simState.T} K`;
      liveCalcOutput.innerHTML =
        `สภาวะเริ่มต้น (P₁=1.23 atm, V₁=20 L, T₁=300 K) → P₁V₁/T₁ = <strong>0.0821 atm·L/K</strong><br>` +
        `• สภาวะใหม่ (V₂=${simState.V} L, T₂=${simState.T} K [${celsius}°C]) → P₂ = <strong>${simState.P.toFixed(2)} atm</strong>`;
    } else if (currentLaw === 'avogadro') {
      liveReadoutBadge.textContent = `V = ${simState.V.toFixed(2)} L | n = ${simState.n.toFixed(2)} mol`;
      liveCalcOutput.innerHTML =
        `ที่สภาวะ STP (P = 1.00 atm, T = 273 K คงที่)<br>` +
        `• เมื่อมีแก๊ส <strong>${simState.n.toFixed(2)} mol</strong> → ปริมาตร V = ${simState.n.toFixed(2)} × 22.4 = <strong>${simState.V.toFixed(2)} L</strong>`;
    } else if (currentLaw === 'ideal') {
      const celsius = simState.T - 273;
      liveReadoutBadge.textContent = `P = ${simState.P.toFixed(2)} atm | V = ${simState.V} L | T = ${simState.T} K`;
      liveCalcOutput.innerHTML =
        `แทนค่า P = (nRT) / V = (${simState.n.toFixed(1)} × 0.0821 × ${simState.T}) ÷ ${simState.V}<br>` +
        `• ความดัน P = <strong>${simState.P.toFixed(2)} atm</strong> (${(simState.P * 760).toFixed(0)} mmHg) ที่อุณหภูมิ ${celsius}°C (${simState.T} K)`;
    } else if (currentLaw === 'dalton') {
      const nTot = simState.nA + simState.nB + simState.nC;
      const pA = (simState.nA * R_CONST * 273) / 22.4;
      const pB = (simState.nB * R_CONST * 273) / 22.4;
      const pC = (simState.nC * R_CONST * 273) / 22.4;
      const pTot = pA + pB + pC;
      simState.P = pTot;
      liveReadoutBadge.textContent = `P_total = ${pTot.toFixed(2)} atm | n_total = ${nTot.toFixed(1)} mol`;
      liveCalcOutput.innerHTML =
        `ถังปริมาตร 22.4 L ที่ 273 K • โมลรวม = <strong>${nTot.toFixed(1)} mol</strong><br>` +
        `• P(He) = <strong>${pA.toFixed(2)} atm</strong> | P(N₂) = <strong>${pB.toFixed(2)} atm</strong> | P(O₂) = <strong>${pC.toFixed(2)} atm</strong><br>` +
        `• ความดันรวม (P_total) = ${pA.toFixed(2)} + ${pB.toFixed(2)} + ${pC.toFixed(2)} = <strong>${pTot.toFixed(2)} atm</strong>`;
    }
  }

  function selectLaw(lawKey) {
    currentLaw = lawKey;
    document.querySelectorAll('.m-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.law === lawKey);
    });

    const info = lawsData[lawKey];
    document.getElementById('chamberTag').textContent = info.tag;
    document.getElementById('lawKicker').textContent = info.kicker;
    document.getElementById('lawTitle').textContent = info.title;
    document.getElementById('lawExplanation').textContent = info.explanation;
    document.getElementById('formulaStandard').textContent = info.formulaStd;
    document.getElementById('formulaThai').textContent = info.formulaThai;
    document.getElementById('lawTipBanner').textContent = info.tip;

    const unitsGrid = document.getElementById('unitsGrid');
    unitsGrid.innerHTML = '';
    info.units.forEach(u => {
      const div = document.createElement('div');
      div.className = 'unit-item';
      div.innerHTML = `<strong>${u.name}</strong><span>${u.desc}</span>`;
      unitsGrid.appendChild(div);
    });

    buildControlsForLaw(lawKey);
    updateCalculation();
  }

  document.querySelectorAll('.m-tab').forEach(tab => {
    tab.addEventListener('click', () => selectLaw(tab.dataset.law));
  });

  // ==========================================
  // 3. วาดกระบอกสูบและอนุภาคแก๊สเคลื่อนที่บน CANVAS
  // ==========================================
  function renderGasCanvas() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // คำนวณความสูงกระบอกสูบตามปริมาตร V (6 L -> 55 L)
    const vClamped = Math.max(6, Math.min(56, simState.V));
    const chamberW = 220;
    const chamberX = 75;
    const bottomY = 315;
    const chamberH = 65 + ((vClamped - 6) / 50) * 195;
    const topY = bottomY - chamberH;

    // ความเร็วอนุภาคแปรผันตามรากที่สองของอุณหภูมิเคลวิน (v_rms ∝ √T)
    const speedScale = Math.sqrt(simState.T / 273) * 1.4;

    // วาดผนังกระบอกสูบ
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(chamberX, 45);
    ctx.lineTo(chamberX, bottomY);
    ctx.lineTo(chamberX + chamberW, bottomY);
    ctx.lineTo(chamberX + chamberW, 45);
    ctx.stroke();

    // วาดก้านลูกสูบ (Piston)
    const isFixedVolume = (currentLaw === 'gaylussac' || currentLaw === 'dalton');
    ctx.fillStyle = isFixedVolume ? '#475569' : '#38bdf8';
    ctx.fillRect(chamberX + 2, topY - 12, chamberW - 4, 12);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(chamberX + chamberW / 2 - 6, 18, 12, topY - 30);

    // วาดเปลวไฟหรือน้ำแข็งด้านล่างตามอุณหภูมิ
    if (simState.T > 310) {
      const flameSize = Math.min(24, ((simState.T - 300) / 300) * 24);
      ctx.fillStyle = '#f97316';
      [-45, 0, 45].forEach(dx => {
        ctx.beginPath();
        ctx.ellipse(chamberX + chamberW / 2 + dx, bottomY + 18, 8, flameSize * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (simState.T < 260) {
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(chamberX + 20, bottomY + 8, chamberW - 40, 10);
    }

    // จำนวนอนุภาคที่แสดงตามจำนวนโมล
    let activeCount = Math.min(65, Math.max(6, Math.round(simState.n * 22)));
    if (currentLaw === 'dalton') {
      activeCount = Math.min(65, Math.round((simState.nA + simState.nB + simState.nC) * 9));
    }

    for (let i = 0; i < activeCount; i++) {
      const pt = particles[i];
      pt.rx += pt.vx * 0.006 * speedScale;
      pt.ry += pt.vy * 0.008 * speedScale;

      if (pt.rx <= 0.04) { pt.rx = 0.04; pt.vx *= -1; }
      if (pt.rx >= 0.96) { pt.rx = 0.96; pt.vx *= -1; }
      if (pt.ry <= 0.05) { pt.ry = 0.05; pt.vy *= -1; }
      if (pt.ry >= 0.95) { pt.ry = 0.95; pt.vy *= -1; }

      const px = chamberX + 8 + pt.rx * (chamberW - 16);
      const py = topY + 6 + pt.ry * (chamberH - 12);

      let pColor = '#38bdf8';
      if (currentLaw === 'mole') {
        pColor = gasSpecies[simState.gasIdx].color;
      } else if (currentLaw === 'dalton') {
        const tot = Math.max(0.1, simState.nA + simState.nB + simState.nC);
        const ratio = i / activeCount;
        if (ratio < simState.nA / tot) pColor = '#38bdf8';
        else if (ratio < (simState.nA + simState.nB) / tot) pColor = '#4ade80';
        else pColor = '#fb923c';
      }

      ctx.fillStyle = pColor;
      ctx.beginPath();
      ctx.arc(px, py, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // มาตรวัดความดัน (Pressure Gauge) ด้านขวา
    const gaugeX = 385;
    const gaugeY = 145;
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(gaugeX, gaugeY, 52, 0, Math.PI * 2);
    ctx.stroke();

    // เข็มวัดความดัน
    const pRatio = Math.min(1, simState.P / 4.0);
    const angle = (-0.75 * Math.PI) + pRatio * (1.5 * Math.PI);
    ctx.strokeStyle = simState.P > 2.5 ? '#ef4444' : '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(gaugeX, gaugeY);
    ctx.lineTo(gaugeX + Math.cos(angle) * 40, gaugeY + Math.sin(angle) * 40);
    ctx.stroke();

    ctx.fillStyle = '#f1f5f9';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${simState.P.toFixed(2)} atm`, gaugeX, gaugeY + 72);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px sans-serif';
    ctx.fillText('มาตรวัดความดัน (P)', gaugeX, gaugeY + 88);

    ctx.fillText(`ปริมาตร V = ${simState.V.toFixed(1)} L`, chamberX + chamberW / 2, bottomY + 36);
    ctx.fillText(isFixedVolume ? 'ปริมาตรคงที่ (ถังปิด)' : 'ลูกสูบเคลื่อนที่อิสระ', chamberX + chamberW / 2, 34);

    requestAnimationFrame(renderGasCanvas);
  }

  selectLaw('mole');
  renderGasCanvas();
});
