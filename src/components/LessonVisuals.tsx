import { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Droplets,
  Landmark,
  Layers,
  Scale,
  ScrollText,
  Sparkles,
  Users,
} from 'lucide-react';
import type { VisualSceneId } from '../types';
import { PHRA_RUANG_KINGS } from '../data/lessons';

interface LessonVisualProps {
  sceneId: VisualSceneId;
  caption?: string;
  compact?: boolean;
}

export function LessonVisual({ sceneId, caption, compact = false }: LessonVisualProps) {
  return (
    <figure className="w-full">
      <div
        className={`relative overflow-hidden rounded-[28px] border border-black/[0.06] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.03)] ${
          compact ? 'p-5 md:p-6' : 'p-6 md:p-8'
        }`}
      >
        <SceneRenderer sceneId={sceneId} compact={compact} />
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-[13px] leading-relaxed text-[#6E6E73] px-2">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function SceneRenderer({ sceneId, compact }: { sceneId: VisualSceneId; compact: boolean }) {
  switch (sceneId) {
    case 'wat_mahathat_hero':
      return <WatMahathatScene compact={compact} />;
    case 'founding_factors':
      return <FoundingFactorsScene />;
    case 'kings_dynasty':
      return <KingsDynastyScene />;
    case 'geography_water':
      return <GeographyWaterScene />;
    case 'civilization_blend':
      return <CivilizationBlendScene />;
    case 'father_vs_dhamma':
      return <FatherVsDhammaScene />;
    case 'kingdom_map':
      return <KingdomMapScene />;
    case 'city_administration':
      return <CityAdminScene />;
    case 'economic_factors':
      return <EconomicFactorsScene />;
    case 'economy_trio':
      return <EconomyTrioScene />;
    case 'society_pyramid':
      return <SocietyPyramidScene />;
    case 'laws_stone':
      return <LawsStoneScene />;
    case 'art_architecture':
      return <ArtArchitectureScene />;
    case 'language_literature':
      return <LanguageLiteratureScene />;
    case 'religion_traditions':
      return <ReligionTraditionsScene />;
    case 'diplomacy_purposes':
      return <DiplomacyPurposesScene />;
    case 'diplomacy_map':
      return <DiplomacyMapScene />;
    case 'wisdom_intro':
      return <WisdomIntroScene />;
    case 'wisdom_showcase':
      return <WisdomShowcaseScene />;
    case 'decline_causes':
      return <DeclineCausesScene />;
    case 'sukhothai_timeline':
      return <TimelineScene />;
    default:
      return <WatMahathatScene compact={compact} />;
  }
}

/* 1. Wat Mahathat lotus-bud chedi architectural silhouette */
function WatMahathatScene({ compact }: { compact: boolean }) {
  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg
        viewBox="0 0 640 300"
        className={`w-full ${compact ? 'max-h-[190px]' : 'max-h-[280px]'} h-auto`}
        role="img"
        aria-label="ภาพลายเส้นวัดมหาธาตุและเจดีย์ทรงพุ่มข้าวบิณฑ์สุโขทัย"
      >
        <defs>
          <linearGradient id="skyWarm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F2F6FB" />
            <stop offset="70%" stopColor="#FBF4E7" />
            <stop offset="100%" stopColor="#F4E7CE" />
          </linearGradient>
          <linearGradient id="chediGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B88635" />
            <stop offset="100%" stopColor="#7C561B" />
          </linearGradient>
          <linearGradient id="waterRef" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D6E5EC" />
            <stop offset="100%" stopColor="#EEF5F8" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="640" height="225" rx="20" fill="url(#skyWarm)" />
        {/* Soft sun halo */}
        <circle cx="485" cy="82" r="46" fill="#EBD09B" opacity="0.45" />
        <circle cx="485" cy="82" r="26" fill="#F8E7C1" opacity="0.7" />

        {/* Distant mountain ridges (Khao Luang) */}
        <path
          d="M0 190 Q110 148 220 178 Q340 120 460 172 Q550 140 640 176 L640 225 L0 225 Z"
          fill="#E6DFD2"
          opacity="0.7"
        />

        {/* Lotus-bud main chedi (Phum Khao Bin) */}
        <g transform="translate(320, 40)">
          {/* Stepped base */}
          <rect x="-78" y="160" width="156" height="24" rx="2" fill="#8C6730" />
          <rect x="-64" y="142" width="128" height="20" rx="2" fill="#9A7234" />
          <rect x="-50" y="124" width="100" height="19" rx="2" fill="#A67B39" />
          <rect x="-34" y="96" width="68" height="30" rx="2" fill="#946B2E" />
          <rect x="-26" y="74" width="52" height="24" rx="2" fill="#A77D3C" />
          {/* Lotus bud top */}
          <path
            d="M0 8 C-14 26 -24 44 -20 66 L20 66 C24 44 14 26 0 8 Z"
            fill="url(#chediGold)"
          />
          <rect x="-22" y="64" width="44" height="11" rx="2" fill="#865E24" />
          <line x1="0" y1="-2" x2="0" y2="12" stroke="#7C561B" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Left & right minor prangs */}
        <g transform="translate(185, 118)" opacity="0.88">
          <rect x="-28" y="88" width="56" height="19" fill="#9C8462" />
          <rect x="-18" y="60" width="36" height="30" fill="#A9906C" />
          <path d="M0 16 C-12 34 -16 48 -14 62 L14 62 C16 48 12 34 0 16 Z" fill="#8C7452" />
        </g>
        <g transform="translate(455, 118)" opacity="0.88">
          <rect x="-28" y="88" width="56" height="19" fill="#9C8462" />
          <rect x="-18" y="60" width="36" height="30" fill="#A9906C" />
          <path d="M0 16 C-12 34 -16 48 -14 62 L14 62 C16 48 12 34 0 16 Z" fill="#8C7452" />
        </g>

        {/* Columns in front */}
        {[120, 150, 250, 390, 490, 520].map((x) => (
          <rect key={x} x={x} y="168" width="8" height="54" rx="1.5" fill="#7D6B53" opacity="0.72" />
        ))}

        {/* Foreground lotus pond reflection */}
        <rect x="0" y="222" width="640" height="72" rx="16" fill="url(#waterRef)" />
        <path
          d="M270 236 L370 236 M288 248 L352 248 M305 260 L335 260"
          stroke="#9A7234"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.28"
        />
        <path
          d="M70 250 Q130 246 190 250 M440 264 Q510 260 570 264"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Quiet caption inside canvas */}
        <text x="28" y="42" fill="#515154" fontSize="13" fontWeight="600">
          วัดมหาธาตุ · เมืองเก่าสุโขทัย
        </text>
        <text x="28" y="62" fill="#6E6E73" fontSize="12">
          ราชธานีแห่งแรกของไทย · ราว พ.ศ. 1792
        </text>
      </svg>
    </div>
  );
}

/* 2. Founding Factors */
function FoundingFactorsScene() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-2xl bg-[#F5F5F7] p-5">
        <div className="flex items-center gap-2 text-[#0071E3] mb-3">
          <Layers className="w-4 h-4" />
          <span className="text-sm font-semibold">ปัจจัยภายใน (3 ด้าน)</span>
        </div>
        <ul className="space-y-2.5 text-sm text-[#1D1D1F]">
          <li className="flex gap-2.5">
            <span className="text-[#0071E3] font-semibold tabular-nums">1.</span>
            <span>ชุมชนสุโขทัยขยายตัวเข้มแข็งในลุ่มน้ำปิง ยม น่าน</span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-[#0071E3] font-semibold tabular-nums">2.</span>
            <span>ทำเลบนเส้นทางการค้าทางบกและทางน้ำสู่ลุ่มเจ้าพระยา</span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-[#0071E3] font-semibold tabular-nums">3.</span>
            <span>ผู้นำเข้มแข็ง: พ่อขุนบางกลางหาว &amp; พ่อขุนผาเมือง</span>
          </li>
        </ul>
      </div>
      <div className="rounded-2xl bg-[#F7F3EC] p-5">
        <div className="flex items-center gap-2 text-[#9A6B25] mb-3">
          <Compass className="w-4 h-4" />
          <span className="text-sm font-semibold">ปัจจัยภายนอก (2 ด้าน)</span>
        </div>
        <ul className="space-y-2.5 text-sm text-[#1D1D1F]">
          <li className="flex gap-2.5">
            <span className="text-[#9A6B25] font-semibold tabular-nums">1.</span>
            <span>เขมรโบราณเสื่อมอำนาจหลังพระเจ้าชัยวรมันที่ 7 สวรรคต (พ.ศ. 1761)</span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-[#9A6B25] font-semibold tabular-nums">2.</span>
            <span>คนไทยในแคว้นอื่นยอมรับอำนาจของแคว้นสุโขทัย</span>
          </li>
        </ul>
        <div className="mt-4 pt-3 border-t border-black/[0.06] flex items-center gap-2 text-xs text-[#6E6E73]">
          <ArrowRight className="w-3.5 h-3.5 text-[#9A6B25]" />
          <span>รวมพลังขับไล่ขอมสบาดโขลญลำพงสำเร็จ พ.ศ. 1792</span>
        </div>
      </div>
    </div>
  );
}

/* 3. Dynasty of 9 Kings */
function KingsDynastyScene() {
  const [selected, setSelected] = useState(0);
  const king = PHRA_RUANG_KINGS[selected];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-display text-base font-semibold text-[#1D1D1F]">
          รายพระนามราชวงศ์พระร่วง (9 พระองค์)
        </h4>
        <span className="text-xs text-[#6E6E73] tabular-nums">แตะเพื่อดูช่วงเวลา</span>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-9 gap-2">
        {PHRA_RUANG_KINGS.map((k, idx) => (
          <button
            key={k.order}
            type="button"
            onClick={() => setSelected(idx)}
            className={`h-11 rounded-xl font-display text-sm font-semibold tabular-nums transition-all cursor-pointer ${
              selected === idx
                ? 'bg-[#0071E3] text-white shadow-sm scale-[1.03]'
                : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED]'
            }`}
          >
            {k.order}
          </button>
        ))}
      </div>
      <div className="rounded-2xl bg-[#F5F5F7] px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <p className="text-xs text-[#6E6E73] tabular-nums">ลำดับที่ {king.order} แห่งราชวงศ์พระร่วง</p>
          <p className="font-display text-lg font-semibold text-[#1D1D1F] mt-0.5">{king.name}</p>
        </div>
        <p className="text-sm text-[#515154] tabular-nums">{king.reign}</p>
      </div>
    </div>
  );
}

/* 4. Geography & Water Management */
function GeographyWaterScene() {
  return (
    <div className="space-y-4">
      <svg viewBox="0 0 640 230" className="w-full h-auto" role="img" aria-label="แผนภาพการจัดการน้ำและทำนบพระร่วง">
        <rect x="0" y="0" width="640" height="230" rx="18" fill="#F2F7F6" />
        {/* Mountain west */}
        <path d="M0 165 Q65 40 160 120 Q200 148 230 165 Z" fill="#C7D7D2" />
        <text x="26" y="74" fill="#2E6B62" fontSize="12" fontWeight="600">
          ทิวเขาถนนธงชัย / ตะนาวศรี
        </text>
        <text x="26" y="92" fill="#515154" fontSize="11">
          (เขตอับฝน · แห้งแล้งฤดูหนาว)
        </text>

        {/* Dam (Saridphong) */}
        <rect x="200" y="130" width="16" height="44" rx="3" fill="#9A6B25" />
        <text x="172" y="122" fill="#9A6B25" fontSize="11" fontWeight="600">
          สรีดภงส์ (ทำนบพระร่วง)
        </text>

        {/* Underground pipe & water channel */}
        <path d="M216 154 L365 154" stroke="#0071E3" strokeWidth="5" strokeDasharray="8 6" />
        <rect x="260" y="166" width="120" height="24" rx="12" fill="#FFFFFF" opacity="0.88" />
        <text x="274" y="182" fill="#0071E3" fontSize="11" fontWeight="600">
          ท่อดินลำเลียงน้ำเข้าเมือง
        </text>

        {/* City ponds (Traphang) */}
        <rect x="368" y="140" width="64" height="30" rx="8" fill="#6BB6E3" opacity="0.8" />
        <text x="380" y="159" fill="#FFFFFF" fontSize="11" fontWeight="600">
          ตระพัง
        </text>

        {/* Yom river 13km away */}
        <path d="M565 20 Q535 90 568 150 Q585 185 555 220" stroke="#0071E3" strokeWidth="18" fill="none" opacity="0.28" strokeLinecap="round" />
        <path d="M565 20 Q535 90 568 150 Q585 185 555 220" stroke="#0071E3" strokeWidth="6" fill="none" opacity="0.7" strokeLinecap="round" />
        <text x="515" y="108" fill="#0071E3" fontSize="12" fontWeight="600">
          แม่น้ำยม
        </text>

        {/* Distance arrow */}
        <line x1="436" y1="154" x2="546" y2="154" stroke="#515154" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x="454" y="145" fill="#1D1D1F" fontSize="11" fontWeight="600">
          ห่าง ~13 กม.
        </text>
      </svg>
    </div>
  );
}

/* 5. Civilization Blend */
function CivilizationBlendScene() {
  const pillars = [
    { title: 'ไทยดั้งเดิม', desc: 'วิถีชีวิต ภาษา และความเชื่อเรื่องผีบรรพบุรุษ', bg: 'bg-[#F5F5F7]' },
    { title: 'ลังกา & นครศรีฯ', desc: 'พุทธศาสนาเถรวาทลัทธิลังกาวงศ์', bg: 'bg-[#F7F3EC]' },
    { title: 'เขมรโบราณ & มอญ', desc: 'ศิลปกรรมยุคแรก กฎหมาย และรากฐานอักษร', bg: 'bg-[#EEF5FA]' },
    { title: 'จีน', desc: 'การค้าบรรณาการ เทคนิคเดินเรือ และเครื่องเคลือบ', bg: 'bg-[#EFF5F3]' },
  ];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {pillars.map((p) => (
          <div key={p.title} className={`${p.bg} rounded-2xl p-4`}>
            <p className="font-display text-sm font-semibold text-[#1D1D1F]">{p.title}</p>
            <p className="text-xs text-[#515154] mt-1 leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
      <div className="text-center text-xs font-medium text-[#2E6B62] bg-[#EFF5F3] rounded-xl py-2.5 px-4">
        หลอมรวมภายใต้หลักพระพุทธศาสนา → เกิดเอกลักษณ์อารยธรรมสุโขทัย
      </div>
    </div>
  );
}

/* 6. Father vs Dhamma Raja */
function FatherVsDhammaScene() {
  const [mode, setMode] = useState<'father' | 'dhamma' | 'godking'>('father');
  const data = {
    father: {
      title: 'พ่อปกครองลูก',
      era: 'ระยะแรก · สมัยพ่อขุนรามคำแหงมหาราช',
      points: [
        'ความสัมพันธ์ใกล้ชิดเสมือนบิดาดูแลบุตร',
        'แขวนกระดิ่งหน้าประตูวังให้ราษฎรสั่นร้องทุกข์',
        'พระมหากษัตริย์เสด็จตัดสินคดีด้วยพระองค์เอง',
      ],
      accent: 'text-[#0071E3]',
    },
    dhamma: {
      title: 'ธรรมราชา',
      era: 'สมัยพระมหาธรรมราชาที่ 1 (ลิไทย)',
      points: [
        'ยึดหลักทศพิธราชธรรม (ธรรม 10 ประการ)',
        'ปกครองด้วยศีลธรรมเพื่อให้บ้านเมืองร่มเย็น',
        'ถ่ายทอดผ่านพระราชนิพนธ์ “ไตรภูมิพระร่วง”',
      ],
      accent: 'text-[#2E6B62]',
    },
    godking: {
      title: 'คติสมมติเทพ (เริ่มปรากฏ)',
      era: 'ตอนปลายสมัยสุโขทัย',
      points: [
        'เริ่มใช้ราชาศัพท์กับพระมหากษัตริย์',
        'สร้างหอเทวาลัยมหาเกษตร ประดิษฐานเทวรูป',
        'ยังไม่ชัดเจนเท่าสมัยกรุงศรีอยุธยา',
      ],
      accent: 'text-[#9A6B25]',
    },
  }[mode];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5 p-1 bg-[#F5F5F7] rounded-xl">
        {(
          [
            { id: 'father', label: 'พ่อปกครองลูก' },
            { id: 'dhamma', label: 'ธรรมราชา' },
            { id: 'godking', label: 'สมมติเทพ' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              mode === tab.id ? 'bg-white text-[#1D1D1F] shadow-sm' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="px-2 py-2">
        <p className={`font-display text-lg font-semibold ${data.accent}`}>{data.title}</p>
        <p className="text-xs text-[#6E6E73] mt-0.5">{data.era}</p>
        <ul className="mt-3 space-y-2 text-sm text-[#1D1D1F]">
          {data.points.map((pt) => (
            <li key={pt} className="flex items-start gap-2.5">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current opacity-60 shrink-0" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* 7. Kingdom Map */
function KingdomMapScene() {
  return (
    <div className="space-y-3">
      <svg viewBox="0 0 560 280" className="w-full h-auto" role="img" aria-label="แผนผังทิศทางการขยายอาณาเขตสุโขทัย">
        <rect x="0" y="0" width="560" height="280" rx="18" fill="#F2F6FB" />
        {/* Compass lines */}
        <line x1="280" y1="36" x2="280" y2="244" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="5 5" />
        <line x1="90" y1="140" x2="470" y2="140" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="5 5" />
        {/* Expansion halo */}
        <ellipse cx="280" cy="140" rx="145" ry="88" fill="#0071E3" opacity="0.08" stroke="#0071E3" strokeWidth="1.5" strokeDasharray="4 4" />
        {/* Center Sukhothai */}
        <circle cx="280" cy="140" r="24" fill="#0071E3" />
        <text x="280" y="144" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
          สุโขทัย
        </text>
        {/* North */}
        <rect x="200" y="16" width="160" height="44" rx="12" fill="#FFFFFF" />
        <text x="280" y="34" textAnchor="middle" fill="#0071E3" fontSize="11" fontWeight="600">ทิศเหนือ</text>
        <text x="280" y="50" textAnchor="middle" fill="#1D1D1F" fontSize="11">แพร่ · น่าน · เมืองชวา (หลวงพระบาง)</text>
        {/* South */}
        <rect x="190" y="218" width="180" height="44" rx="12" fill="#FFFFFF" />
        <text x="280" y="236" textAnchor="middle" fill="#0071E3" fontSize="11" fontWeight="600">ทิศใต้</text>
        <text x="280" y="252" textAnchor="middle" fill="#1D1D1F" fontSize="11">พระบาง · สุพรรณภูมิ · นครศรีธรรมราช</text>
        {/* West */}
        <rect x="16" y="118" width="142" height="44" rx="12" fill="#FFFFFF" />
        <text x="87" y="136" textAnchor="middle" fill="#0071E3" fontSize="11" fontWeight="600">ทิศตะวันตก</text>
        <text x="87" y="152" textAnchor="middle" fill="#1D1D1F" fontSize="11">เมืองฉอด · หงสาวดี</text>
        {/* East */}
        <rect x="402" y="118" width="142" height="44" rx="12" fill="#FFFFFF" />
        <text x="473" y="136" textAnchor="middle" fill="#0071E3" fontSize="11" fontWeight="600">ทิศตะวันออก</text>
        <text x="473" y="152" textAnchor="middle" fill="#1D1D1F" fontSize="11">สองแคว · เวียงจันทน์</text>
      </svg>
    </div>
  );
}

/* 8. City Administration */
function CityAdminScene() {
  const cities = [
    { name: 'กรุงสุโขทัย', role: 'ราชธานี · ศูนย์กลางอำนาจ', tone: 'bg-[#0071E3] text-white' },
    { name: 'ศรีสัชนาลัย', role: 'เมืองสำคัญทิศเหนือ', tone: 'bg-[#F5F5F7] text-[#1D1D1F]' },
    { name: 'กำแพงเพชร', role: 'เมืองด่านด้านตะวันตก/ใต้', tone: 'bg-[#F5F5F7] text-[#1D1D1F]' },
    { name: 'สองแคว (พิษณุโลก)', role: 'เมืองสำคัญด้านตะวันออก', tone: 'bg-[#F5F5F7] text-[#1D1D1F]' },
  ];
  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-[#1D1D1F]">4 เมืองใหญ่สำคัญในการกระจายอำนาจ</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {cities.map((c) => (
          <div key={c.name} className={`rounded-2xl p-4 ${c.tone}`}>
            <p className="font-display text-base font-semibold">{c.name}</p>
            <p className={`text-xs mt-1 ${c.tone.includes('white') ? 'text-white/85' : 'text-[#6E6E73]'}`}>
              {c.role}
            </p>
          </div>
        ))}
      </div>
      <p className="text-xs text-[#6E6E73]">
        แบ่งหัวเมืองเป็นชั้นใน ชั้นกลาง ชั้นนอก และแต่งตั้งพระโอรสไปปกครองเมืองใหญ่สำคัญ
      </p>
    </div>
  );
}

/* 9. Economic Factors */
function EconomicFactorsScene() {
  const items = [
    { num: '01', title: 'ระบบชลประทาน', desc: 'ตระพังและทำนบพระร่วง ช่วยให้เพาะปลูกได้ตลอดปี', icon: Droplets },
    { num: '02', title: 'ศูนย์กลางคมนาคม', desc: 'เชื่อมลุ่มน้ำปิง ยม น่าน และชายฝั่งทะเลสองด้าน', icon: Compass },
    { num: '03', title: 'ยกเว้นภาษี “จกอบ”', desc: 'ไม่เก็บภาษีผ่านด่าน ดึงดูดพ่อค้าต่างถิ่นมาค้าขาย', icon: Scale },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.num} className="rounded-2xl bg-[#F5F5F7] p-4 flex flex-col gap-2">
            <Icon className="w-5 h-5 text-[#2E6B62]" />
            <p className="font-display text-sm font-semibold text-[#1D1D1F]">{item.title}</p>
            <p className="text-xs text-[#515154] leading-relaxed">{item.desc}</p>
          </div>
        );
      })}
    </div>
  );
}

/* 10. Economy Trio */
function EconomyTrioScene() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="rounded-2xl bg-[#EFF5F3] p-5 text-center">
        <div className="mx-auto mb-3 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-xs">
          <Droplets className="w-6 h-6 text-[#2E6B62]" />
        </div>
        <p className="font-display text-sm font-semibold text-[#1D1D1F]">เกษตรกรรม</p>
        <p className="text-xs text-[#515154] mt-1">สรีดภงส์ · คู · ฝาย · ตระพัง</p>
      </div>
      <div className="rounded-2xl bg-[#F7F3EC] p-5 text-center">
        <svg viewBox="0 0 48 48" className="mx-auto mb-3 w-12 h-12">
          <circle cx="24" cy="24" r="20" fill="#FFFFFF" />
          <path d="M16 27 C14 17 20 13 24 13 C28 13 34 17 32 27 C30 33 18 33 16 27 Z" fill="#A78A68" />
          <circle cx="24" cy="23" r="3.5" fill="#FFFFFF" opacity="0.7" />
        </svg>
        <p className="font-display text-sm font-semibold text-[#1D1D1F]">พาณิชยกรรม</p>
        <p className="text-xs text-[#515154] mt-1">ตลาดปสาน · เบี้ย · บาท · พดด้วง</p>
      </div>
      <div className="rounded-2xl bg-[#EEF5FA] p-5 text-center">
        <svg viewBox="0 0 48 48" className="mx-auto mb-3 w-12 h-12">
          <circle cx="24" cy="24" r="20" fill="#FFFFFF" />
          <path d="M18 14 L30 14 L28 19 C33 22 34 31 28 35 L20 35 C14 31 15 22 20 19 Z" fill="#5E9C92" />
          <ellipse cx="24" cy="14" rx="6" ry="2" fill="#3E756D" />
        </svg>
        <p className="font-display text-sm font-semibold text-[#1D1D1F]">หัตถกรรม</p>
        <p className="text-xs text-[#515154] mt-1">เครื่องสังคโลก · เตาทุเรียง</p>
      </div>
    </div>
  );
}

/* 11. Society Pyramid */
function SocietyPyramidScene() {
  const tiers = [
    { label: 'พระมหากษัตริย์', width: 'w-2/5', bg: 'bg-[#0071E3] text-white' },
    { label: 'พระราชวงศ์ (เจ้านาย)', width: 'w-3/5', bg: 'bg-[#2C87E5] text-white' },
    { label: 'ขุนนาง', width: 'w-3/4', bg: 'bg-[#E8F1FB] text-[#1D1D1F]' },
    { label: 'ไพร่ (สามัญชน)', width: 'w-11/12', bg: 'bg-[#F5F5F7] text-[#1D1D1F]' },
    { label: 'ข้า (ไม่มีอิสระ)', width: 'w-full', bg: 'bg-[#EBEBF0] text-[#515154]' },
  ];
  return (
    <div className="space-y-3">
      <div className="flex flex-col items-center gap-2">
        {tiers.map((t) => (
          <div
            key={t.label}
            className={`${t.width} ${t.bg} rounded-xl py-2.5 px-3 text-center text-xs sm:text-sm font-medium transition-all`}
          >
            {t.label}
          </div>
        ))}
      </div>
      <div className="pt-2 flex items-center justify-center gap-2 text-xs text-[#9A6B25]">
        <Users className="w-4 h-4" />
        <span>พระภิกษุสงฆ์ — ทุกชนชั้นสามารถบวชเรียนและเป็นที่ยึดเหนี่ยวจิตใจ</span>
      </div>
    </div>
  );
}

/* 12. Four Laws on Stone */
function LawsStoneScene() {
  const laws = [
    { num: '1', title: 'ลักษณะทรัพย์สินมรดก', note: 'คุ้มครองการส่งต่อทรัพย์สินแก่ลูกหลาน' },
    { num: '2', title: 'ลักษณะการพิจารณาคดีความ', note: 'ตัดสินอย่างเป็นธรรมไม่เข้าข้างฝ่ายใด' },
    { num: '3', title: 'ลักษณะการร้องฎีกา', note: 'เปิดโอกาสให้ราษฎรสั่นกระดิ่งร้องทุกข์' },
    { num: '4', title: 'ลักษณะโจร', note: 'ลงโทษผู้ลักทรัพย์เพื่อรักษาความสงบ' },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {laws.map((law) => (
        <div key={law.num} className="rounded-2xl bg-[#F5F5F7] p-4 flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-white text-[#1D1D1F] font-display text-sm font-semibold flex items-center justify-center shrink-0 tabular-nums">
            {law.num}
          </div>
          <div>
            <p className="text-sm font-semibold text-[#1D1D1F]">{law.title}</p>
            <p className="text-xs text-[#6E6E73] mt-0.5">{law.note}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* 13. Three Chedis Architecture */
function ArtArchitectureScene() {
  return (
    <div className="grid grid-cols-3 gap-3 items-end">
      <div className="rounded-2xl bg-[#F7F3EC] p-4 text-center">
        <svg viewBox="0 0 80 96" className="mx-auto w-16 h-20">
          <rect x="16" y="76" width="48" height="14" fill="#9A7234" />
          <rect x="24" y="54" width="32" height="22" fill="#A67B39" />
          <path d="M40 12 C32 24 28 36 30 54 L50 54 C52 36 48 24 40 12 Z" fill="#B88635" />
        </svg>
        <p className="text-xs font-semibold text-[#1D1D1F] mt-2">พุ่มข้าวบิณฑ์</p>
        <p className="text-[11px] text-[#6E6E73]">สุโขทัยแท้</p>
      </div>
      <div className="rounded-2xl bg-[#F5F5F7] p-4 text-center">
        <svg viewBox="0 0 80 96" className="mx-auto w-16 h-20">
          <rect x="14" y="74" width="52" height="16" fill="#7D7D82" />
          <path d="M22 74 C22 46 32 42 40 42 C48 42 58 46 58 74 Z" fill="#8E8E93" />
          <polygon points="40,12 35,42 45,42" fill="#6E6E73" />
        </svg>
        <p className="text-xs font-semibold text-[#1D1D1F] mt-2">ทรงลังกา</p>
        <p className="text-[11px] text-[#6E6E73]">วัดช้างล้อม</p>
      </div>
      <div className="rounded-2xl bg-[#EEF5FA] p-4 text-center">
        <svg viewBox="0 0 80 96" className="mx-auto w-16 h-20">
          <rect x="18" y="60" width="44" height="30" fill="#6E8BA3" />
          <rect x="31" y="68" width="18" height="22" rx="9" fill="#EEF5FA" />
          <path d="M26 60 C26 42 33 38 40 38 C47 38 54 42 54 60 Z" fill="#4E6D87" />
          <polygon points="40,14 36,38 44,38" fill="#3D5970" />
        </svg>
        <p className="text-xs font-semibold text-[#1D1D1F] mt-2">ลังกาผสมศรีวิชัย</p>
        <p className="text-[11px] text-[#6E6E73]">เจดีย์เจ็ดแถว</p>
      </div>
    </div>
  );
}

/* 14. Language & Literature */
function LanguageLiteratureScene() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-2xl bg-[#F7F3EC] p-5">
        <p className="text-xs font-medium text-[#9A6B25]">พ.ศ. 1826 · ลายสือไทย</p>
        <p className="font-display text-2xl font-bold text-[#1D1D1F] tracking-wide mt-2 leading-snug">
          พ่อกูชื่อศรีอินทราทิตย์
        </p>
        <p className="text-xs text-[#515154] mt-3 leading-relaxed">
          สระและพยัญชนะวางเรียงอยู่บรรทัดเดียวกัน ไม่มีพยัญชนะซ้อน สะดวกต่อการเขียนและการพิมพ์ในยุคปัจจุบัน
        </p>
      </div>
      <div className="rounded-2xl bg-[#F5F5F7] p-5 flex flex-col justify-between">
        <div>
          <ScrollText className="w-5 h-5 text-[#0071E3] mb-2" />
          <p className="font-display text-base font-semibold text-[#1D1D1F]">วรรณคดีเล่มแรกของไทย</p>
          <p className="text-sm text-[#1D1D1F] font-medium mt-1">ไตรภูมิพระร่วง (พ.ศ. 1888)</p>
        </div>
        <p className="text-xs text-[#515154] mt-3 leading-relaxed">
          พระราชนิพนธ์ของพระมหาธรรมราชาที่ 1 (ลิไทย) สอนเรื่องนรก–สวรรค์ และทศพิธราชธรรม
        </p>
      </div>
    </div>
  );
}

/* 15. Religion & Traditions */
function ReligionTraditionsScene() {
  const traditions = [
    { name: 'การให้ทานและถือศีล', note: 'นิยมปฏิบัติช่วงเข้าพรรษา' },
    { name: 'เผาเทียนเล่นไฟ', note: 'ที่มาของประเพณีลอยกระทง' },
    { name: 'การทอดกฐิน', note: 'ถวายผ้ากฐินหลังออกพรรษา' },
    { name: 'ทำบุญ–ฟังธรรมวันพระ', note: 'ขึ้น–แรม 8 และ 15 ค่ำ' },
    { name: 'ฟังเทศน์มหาชาติ', note: 'เรื่องพระเวสสันดรบำเพ็ญทาน' },
    { name: 'นับถือผีและเทวดา', note: 'บูชาสิ่งศักดิ์สิทธิ์ประจำภูเขา' },
  ];
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {traditions.map((tr) => (
        <div key={tr.name} className="rounded-2xl bg-[#F5F5F7] p-3.5">
          <p className="text-xs sm:text-sm font-semibold text-[#1D1D1F]">{tr.name}</p>
          <p className="text-[11px] text-[#6E6E73] mt-1">{tr.note}</p>
        </div>
      ))}
    </div>
  );
}

/* 16. Diplomacy Purposes */
function DiplomacyPurposesScene() {
  const goals = [
    'ขยายอำนาจและขอบเขตดินแดน',
    'รักษาความมั่นคงและป้องกันการรุกราน',
    'เพื่อผลประโยชน์ทางเศรษฐกิจและการค้า',
    'เผยแพร่และรับการถ่ายทอดวัฒนธรรม',
    'รักษาสัมพันธไมตรีอันดีกับรัฐอื่น ๆ',
  ];
  return (
    <div className="space-y-2.5">
      {goals.map((g, i) => (
        <div key={g} className="flex items-center gap-3 rounded-xl bg-[#F5F5F7] px-4 py-3">
          <span className="font-display text-sm font-semibold text-[#0071E3] tabular-nums w-6">
            0{i + 1}
          </span>
          <span className="text-sm text-[#1D1D1F]">{g}</span>
        </div>
      ))}
    </div>
  );
}

/* 17. Diplomacy Network */
function DiplomacyMapScene() {
  const partners = [
    { name: 'ล้านนา', focus: 'พันธมิตร · พุทธศาสนา', color: 'bg-[#EFF5F3] text-[#2E6B62]' },
    { name: 'อยุธยา', focus: 'การทูต · เครือญาติ · ผนวกรวม', color: 'bg-[#EEF5FA] text-[#0071E3]' },
    { name: 'นครศรีธรรมราช', focus: 'พุทธศาสนาลังกาวงศ์', color: 'bg-[#F7F3EC] text-[#9A6B25]' },
    { name: 'หัวเมืองมอญ', focus: 'เมืองท่าทะเลอันดามัน', color: 'bg-[#EEF5FA] text-[#0071E3]' },
    { name: 'ลังกา', focus: 'รอยพระพุทธบาท · พระธรรม', color: 'bg-[#F7F3EC] text-[#9A6B25]' },
    { name: 'จีน', focus: 'การค้าระบบบรรณาการ', color: 'bg-[#F5F5F7] text-[#1D1D1F]' },
  ];
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {partners.map((p) => (
        <div key={p.name} className={`rounded-2xl p-4 ${p.color}`}>
          <p className="font-display text-sm font-semibold">{p.name}</p>
          <p className="text-xs opacity-85 mt-1">{p.focus}</p>
        </div>
      ))}
    </div>
  );
}

/* 18. Wisdom Intro */
function WisdomIntroScene() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {[
        { label: 'ปัจจัยดำรงชีวิต', desc: 'เครื่องมือ เครื่องใช้จำเป็น' },
        { label: 'แก้ปัญหาธรรมชาติ', desc: 'เก็บน้ำใช้ในฤดูแล้ง' },
        { label: 'หลักธรรมพุทธศาสนา', desc: 'สร้างสังคมสงบสุข' },
        { label: 'ความมั่นคงของชาติ', desc: 'ภาษาพูด–เขียนเดียวกัน' },
      ].map((f) => (
        <div key={f.label} className="rounded-2xl bg-[#F5F5F7] p-4">
          <Sparkles className="w-4 h-4 text-[#9A6B25] mb-2" />
          <p className="text-sm font-semibold text-[#1D1D1F]">{f.label}</p>
          <p className="text-xs text-[#6E6E73] mt-0.5">{f.desc}</p>
        </div>
      ))}
    </div>
  );
}

/* 19. Seven Thai Wisdoms Showcase */
function WisdomShowcaseScene() {
  const items = [
    'สรีดภงส์ / ตระพัง',
    'ก่อสร้างด้วยศิลาแลง',
    'เครื่องสังคโลก (เผาฤดูฝน)',
    'โลหกรรมสำริดผสมตะกั่ว',
    'ปูนปั้นผสมน้ำอ้อย',
    'คติธรรมนรก–สวรรค์',
    'ลายสือไทยบรรทัดเดียว',
  ];
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((w, i) => (
        <div key={w} className="rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] flex items-center gap-2">
          <span className="font-display font-semibold text-[#9A6B25] tabular-nums">{i + 1}</span>
          <span>{w}</span>
        </div>
      ))}
    </div>
  );
}

/* 20. Four Decline Causes */
function DeclineCausesScene() {
  const causes = [
    { num: '1', title: 'อำนาจทหารอ่อนแอ', detail: 'ต้องถวายบรรณาการขอเมืองพิษณุโลกคืน' },
    { num: '2', title: 'แย่งชิงอำนาจภายใน', detail: 'ความขัดแย้งระหว่างพระยาบาลกับพระยาราม' },
    { num: '3', title: 'การค้าซบเซาลง', detail: 'มอญและอยุธยาใกล้ทะเลเข้มแข็งขึ้น' },
    { num: '4', title: 'การขยายอำนาจของล้านนา', detail: 'แผ่อำนาจลงมายึดเมืองตากของสุโขทัย' },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {causes.map((c) => (
        <div key={c.num} className="rounded-2xl bg-[#FBF4F3] p-4 flex gap-3 items-start">
          <span className="w-7 h-7 rounded-lg bg-white text-[#C43E3E] font-display text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
            {c.num}
          </span>
          <div>
            <p className="text-sm font-semibold text-[#1D1D1F]">{c.title}</p>
            <p className="text-xs text-[#6E6E73] mt-0.5">{c.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* 21. Interactive Sukhothai Timeline 1792–2006 */
function TimelineScene() {
  const events = [
    { year: '1792', text: 'สถาปนากรุงสุโขทัยเป็นราชธานี เริ่มต้นราชวงศ์พระร่วง' },
    { year: '1826', text: 'พ่อขุนรามคำแหงทรงประดิษฐ์อักษรไทย “ลายสือไทย”' },
    { year: '1839', text: 'ร่วมมือสร้างเมืองนพบุรีศรีนครพิงค์เชียงใหม่กับล้านนา–พะเยา' },
    { year: '1888', text: 'พระมหาธรรมราชาที่ 1 ทรงพระราชนิพนธ์ “ไตรภูมิพระร่วง”' },
    { year: '1893', text: 'สถาปนากรุงศรีอยุธยา เริ่มมีอิทธิพลทางตอนล่าง' },
    { year: '2006', text: 'สมเด็จพระบรมไตรโลกนาถผนวกสุโขทัยเข้ากับอยุธยา' },
  ];
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-[#1D1D1F] mb-1">
        <Landmark className="w-4 h-4 text-[#0071E3]" />
        <span className="font-display text-sm font-semibold">เส้นเวลา 214 ปี อาณาจักรสุโขทัย (พ.ศ. 1792–2006)</span>
      </div>
      <div className="space-y-2">
        {events.map((ev) => (
          <div key={ev.year} className="flex items-baseline gap-4 rounded-xl bg-[#F5F5F7] px-4 py-2.5">
            <span className="font-display text-sm font-bold text-[#0071E3] tabular-nums shrink-0 w-16">
              พ.ศ. {ev.year}
            </span>
            <span className="text-xs sm:text-sm text-[#1D1D1F]">{ev.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
