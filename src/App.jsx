import React, { useState } from "react";
import {
  Rocket,
  Globe,
  Music,
  Cat,
  Users,
  Drone,
  Palette,
  Dumbbell,
  UserCircle,
  PlusCircle,
  MessageCircle,
  Heart,
  Bookmark,
  GraduationCap,
  Code2,
  BookOpen,
  Camera,
  Mic2,
  Leaf,
  Bike,
  Trophy,
  FileText,
  Crown,
  Tag,
  Pencil,
  Phone,
  Send,
} from "lucide-react";

// ==== 丰富化的“社团 MOCK 数据” ====
const clubs = [
  {
    id: 1,
    name: "无人机竞技社",
    desc: "探索科技边界，驰骋蓝天竞技！",
    tags: ["#科技感", "#动手实践", "#零基础友好"],
    count: 42,
    match: 96,
    icon: <Drone className="text-blue-400 w-7 h-7" />,
    presidentName: "张机长",
    presidentAvatar: "https://placehold.co/40x40/2563EB/FFF?text=无",
  },
  {
    id: 2,
    name: "模拟联合国协会",
    desc: "化身外交官，演绎国际风云。",
    tags: ["#社会热点", "#逻辑表达", "#国际视野"],
    count: 58,
    match: 89,
    icon: <Globe className="text-emerald-500 w-7 h-7" />,
    presidentName: "李大使",
    presidentAvatar: "https://placehold.co/40x40/059669/FFF?text=模",
  },
  {
    id: 3,
    name: "随机跳舞社",
    desc: "尽情舞动，释放你的青春活力！",
    tags: ["#活力满满", "#零基础友好", "#交友"],
    count: 37,
    match: 93,
    icon: <Music className="text-pink-500 w-7 h-7" />,
    presidentName: "王舞王",
    presidentAvatar: "https://placehold.co/40x40/EC4899/FFF?text=舞",
  },
  {
    id: 4,
    name: "流浪猫救助站",
    desc: "救助萌猫，守护温柔角落。",
    tags: ["#动物保护", "#公益", "#治愈"],
    count: 24,
    match: 92,
    icon: <Cat className="text-orange-500 w-7 h-7" />,
    presidentName: "陈喵喵",
    presidentAvatar: "https://placehold.co/40x40/F97316/FFF?text=猫",
  },
  {
    id: 5,
    name: "美术创想社",
    desc: "用色彩绘梦，创意无极限。",
    tags: ["#艺术创作", "#美学", "#想象力"],
    count: 31,
    match: 88,
    icon: <Palette className="text-amber-500 w-7 h-7" />,
    presidentName: "周画家",
    presidentAvatar: "https://placehold.co/40x40/D97706/FFF?text=美",
  },
  {
    id: 6,
    name: "燃力健身俱乐部",
    desc: "挥洒汗水，遇见更强的自己！",
    tags: ["#健康生活", "#力量", "#热血"],
    count: 54,
    match: 91,
    icon: <Dumbbell className="text-purple-500 w-7 h-7" />,
    presidentName: "杨教练",
    presidentAvatar: "https://placehold.co/40x40/A855F7/FFF?text=健",
  },
  {
    id: 7,
    name: "代码工坊",
    desc: "开源项目、竞赛组队与技术分享，写代码也能交朋友。",
    tags: ["#编程", "#项目", "#算法"],
    count: 63,
    match: 94,
    icon: <Code2 className="text-sky-500 w-7 h-7" />,
    presidentName: "刘码农",
    presidentAvatar: "https://placehold.co/40x40/0EA5E9/FFF?text=码",
  },
  {
    id: 8,
    name: "周末读书会",
    desc: "每月共读一本好书，思辨Discussion夜等你来。",
    tags: ["#阅读", "#思辨", "#慢生活"],
    count: 29,
    match: 85,
    icon: <BookOpen className="text-amber-700 w-7 h-7" />,
    presidentName: "赵书虫",
    presidentAvatar: "https://placehold.co/40x40/B45309/FFF?text=读",
  },
  {
    id: 9,
    name: "光影摄影协会",
    desc: "外拍、讲座与展览一条龙，记录校园点滴。",
    tags: ["#摄影", "#街拍", "#后期"],
    count: 41,
    match: 90,
    icon: <Camera className="text-gray-700 w-7 h-7" />,
    presidentName: "孙快门",
    presidentAvatar: "https://placehold.co/40x40/374151/FFF?text=摄",
  },
  {
    id: 10,
    name: "阿卡贝拉人声团",
    desc: "纯人声和声编曲，定期公演与校际交流。",
    tags: ["#声乐", "#舞台", "#团队"],
    count: 33,
    match: 87,
    icon: <Mic2 className="text-rose-500 w-7 h-7" />,
    presidentName: "吴和声",
    presidentAvatar: "https://placehold.co/40x40/F43F5E/FFF?text=声",
  },
  {
    id: 11,
    name: "绿色校园公益社",
    desc: "环保宣传、旧物回收与植树志愿活动。",
    tags: ["#环保", "#公益", "#志愿"],
    count: 47,
    match: 86,
    icon: <Leaf className="text-green-600 w-7 h-7" />,
    presidentName: "郑环保",
    presidentAvatar: "https://placehold.co/40x40/16A34A/FFF?text=绿",
  },
  {
    id: 12,
    name: "城市骑行社",
    desc: "周末城市线、补给与安全意识培训，安全出行第一。",
    tags: ["#骑行", "#户外", "#体能"],
    count: 38,
    match: 84,
    icon: <Bike className="text-cyan-600 w-7 h-7" />,
    presidentName: "黄骑手",
    presidentAvatar: "https://placehold.co/40x40/0891B2/FFF?text=骑",
  },
  {
    id: 13,
    name: "电竞校队联盟",
    desc: "五大项目校队选拔与友谊赛，兼顾学业与健康游戏。",
    tags: ["#电竞", "#团队协作", "#赛事"],
    count: 72,
    match: 83,
    icon: <Trophy className="text-yellow-600 w-7 h-7" />,
    presidentName: "徐电竞",
    presidentAvatar: "https://placehold.co/40x40/CA8A04/FFF?text=电",
  },
];

// ==== 登录/注册原型弹窗 ====
function LoginModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white w-[90vw] max-w-sm rounded-2xl shadow-lg p-8 flex flex-col gap-5 relative">
        <button className="absolute right-5 top-4 text-gray-400 hover:text-blue-600" onClick={onClose}>&times;</button>
        <div className="flex flex-col items-center gap-2">
          <GraduationCap className="w-10 h-10 text-blue-600" />
          <div className="text-xl font-bold text-blue-700 mb-2">校园账号一键登录</div>
          <input
            className="w-full border rounded px-4 py-2 mb-2"
            placeholder="学号或手机号"
            disabled
            value="Mock模式：自动获取校园卡信息"
            readOnly
          />
          <button className="w-full py-2 rounded bg-blue-600 text-white font-bold hover:bg-blue-700 transition">一键登录</button>
        </div>
        <div className="text-xs text-center text-gray-400">首次使用将自动注册账号</div>
      </div>
    </div>
  );
}

// ==== 多步 Onboarding 新生入驻表单 ====
function OnboardingModal({ open, onClose, onSubmit }) {
  const steps = [
    {
      label: "你的专业/学院？",
      key: "major",
      type: "select",
      options: ["计算机科学", "机械工程", "经济管理", "外国语", "艺术设计", "生命科学", "法学", "其他"],
    },
    {
      label: "你加入社团的核心诉求？",
      key: "purpose",
      type: "select",
      options: ["拿学分", "交朋友", "零基础技能成长", "就业/履历", "兴趣热爱", "其他"],
    },
    {
      label: "你周中最空闲的时间段？",
      key: "time",
      type: "select",
      options: ["周一晚上", "周三下午", "周五全天", "周末白天", "根据活动安排"],
    },
  ];
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  function handleChoose(val) {
    setAnswers((a) => ({ ...a, [steps[step].key]: val }));
    if (step < steps.length - 1) {
      setTimeout(() => setStep(step + 1), 250);
    } else {
      onSubmit({ ...answers, [steps[step].key]: val });
    }
  }
  function handleClose() {
    setStep(0);
    setAnswers({});
    onClose();
  }
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
      <div className="bg-white w-[93vw] max-w-lg rounded-2xl shadow-2xl p-8 relative flex flex-col">
        <button className="absolute right-4 top-4 text-gray-400 hover:text-blue-600" onClick={handleClose}>&times;</button>
        <div className="flex flex-col gap-4">
          <div className="text-lg font-bold text-blue-700">🎓 新生入驻</div>
          <div className="mb-2 text-gray-800">{steps[step].label}</div>
          <div className="flex flex-wrap gap-3">
            {steps[step].options.map((opt) => (
              <button
                key={opt}
                className="px-4 py-2 bg-blue-50 rounded-full border border-blue-200 text-blue-700 font-medium hover:bg-blue-100 transition"
                onClick={() => handleChoose(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
          <div className="flex gap-2 justify-center mt-6">
            {steps.map((_, idx) => (
              <span
                key={idx}
                className={`inline-block w-4 h-4 rounded-full 
                  ${idx === step ? "bg-blue-600" : idx < step ? "bg-blue-400" : "bg-gray-200"}`}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==== 我的申请页面 · Application Progress ====
function ProgressBar({ step }) {
  const steps = ["已提交", "初审中", "待面试", "录用/未录用"];
  return (
    <div className="flex items-center gap-2 text-xs text-blue-700">
      {steps.map((s, idx) => (
        <span key={s} className={`flex items-center gap-1`}>
          <span className={`w-6 h-1 rounded-full ${step > idx ? "bg-blue-600" : "bg-blue-200"}`}></span>
          <span className={step === idx ? "font-bold text-blue-700" : "text-gray-400"}>{s}</span>
          {idx < steps.length - 1 && <span className="mx-1 text-gray-300">→</span>}
        </span>
      ))}
    </div>
  );
}
const mockApplied = [
  {
    club: "无人机竞技社",
    status: 2, // 0/1/2/3
    reason: "兴趣标签与社团高度匹配",
  },
  {
    club: "模拟联合国协会",
    status: 1,
    reason: "表达能力优异，建议参加初审",
  },
  {
    club: "艺术创想社",
    status: 3,
    reason: "面试表现优异，已录用",
  },
];

function MyApplications({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] bg-black/30 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg max-w-2xl w-[95vw] p-8 relative">
        <button className="absolute top-4 right-6 text-2xl text-gray-400 hover:text-blue-600" onClick={onClose}>&times;</button>
        <div className="mb-5 text-blue-700 text-xl font-bold flex items-center gap-2">
          <UserCircle className="w-7 h-7" /> 我的申请进度
        </div>
        <div className="space-y-7">
          {mockApplied.map((item, i) => (
            <div key={item.club} className="bg-blue-50 rounded-xl p-4 shadow border border-blue-100">
              <div className="text-base font-bold mb-2">{item.club}</div>
              <ProgressBar step={item.status} />
              <div className="text-sm text-gray-500 mt-2">推荐理由：{item.reason}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==== 社团生活分享广场 Feed ====
const mockFeeds = [
  {
    user: "小明",
    avatar: "https://placehold.co/40x40/f3f4fa/090979?text=XM",
    club: "街舞社",
    image: "https://placehold.co/300x180/jpg?text=Dance+Show",
    text: "在街舞社练了两个月，终于能卡上拍子了！",
    likes: 22,
    comments: 3,
    saves: 8,
  },
  {
    user: "小王",
    avatar: "https://placehold.co/40x40/efe6fa/226d79?text=XW",
    club: "无人机社",
    image: "https://placehold.co/300x180/jpg?text=Drone+Day",
    text: "第一次航拍校园风景，社团活动真带劲。",
    likes: 18,
    comments: 4,
    saves: 6,
  },
  {
    user: "小张",
    avatar: "https://placehold.co/40x40/def4ff/007750?text=XZ",
    club: "美术创想社",
    image: "https://placehold.co/300x180/jpg?text=Art+Exhibit",
    text: "我的水彩画第一次被展出啦！感谢社团的陪伴。",
    likes: 39,
    comments: 8,
    saves: 12,
  }
];

// == 分享模态框 ==
function ShareModal({ open, onClose, onPost }) {
  const [text, setText] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    if (text.trim() && onPost) {
      onPost({
        user: "我", 
        avatar: "https://placehold.co/40x40/bae6fd/222?text=Me",
        club: "随机社团",
        image: "https://placehold.co/300x180/png?text=My+Photo",
        text,
        likes: 0, comments: 0, saves: 0
      });
      setText("");
      onClose();
    }
  }
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/30 z-[80] flex items-center justify-center">
      <form className="bg-white p-8 rounded-2xl shadow w-[93vw] max-w-md flex flex-col gap-4 relative" onSubmit={handleSubmit}>
        <button className="absolute top-4 right-5 text-gray-400 text-2xl hover:text-blue-600" onClick={onClose} type="button">&times;</button>
        <div className="font-bold text-blue-700 flex items-center gap-2 text-lg"><PlusCircle className="w-6 h-6" />分享我的社团生活</div>
        <textarea
          className="border border-blue-200 rounded p-3 min-h-[80px] w-full"
          placeholder="分享你的成长与故事…"
          value={text}
          onChange={e => setText(e.target.value)}
          required
        />
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded">发布</button>
      </form>
    </div>
  );
}

function FeedCard({ feed }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 mb-5 max-w-md w-full">
      <div className="flex items-center gap-3 mb-2">
        <img src={feed.avatar} alt="" className="w-9 h-9 rounded-full bg-gray-200" />
        <div>
          <div className="text-sm font-bold text-blue-700">{feed.user}</div>
          <div className="text-xs text-gray-400 mt-0.5">#{feed.club}</div>
        </div>
      </div>
      <img src={feed.image} alt="" className="rounded-lg object-cover w-full max-h-40 mb-3" />
      <div className="text-gray-700 text-base mb-3 leading-relaxed">{feed.text}</div>
      <div className="flex gap-6 text-gray-400 items-center text-sm">
        <span className="flex items-center gap-1"><Heart className="w-4 h-4" />{feed.likes}</span>
        <span className="flex items-center gap-1"><MessageCircle className="w-4 h-4" />{feed.comments}</span>
        <span className="flex items-center gap-1"><Bookmark className="w-4 h-4" />{feed.saves}</span>
      </div>
    </div>
  );
}

// == 热门社团网格：向下排列，大屏每行 3 个 ==
function HotClubsRow({ clubs, onOpenChat }) {
  const [appliedIds, setAppliedIds] = useState([]);
  const [detailClub, setDetailClub] = useState(null);

  function handleApply(id) {
    if (appliedIds.includes(id)) return;
    setAppliedIds((prev) => [...prev, id]);
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {clubs.map((club) => {
          const applied = appliedIds.includes(club.id);
          return (
            <div key={club.id} className="min-w-0">
              <div className="rounded-xl bg-white shadow p-4 flex flex-col gap-2 h-full">
                <div className="flex items-center gap-2">
                  {club.icon}
                  <div className="font-bold text-gray-800 leading-tight">{club.name}</div>
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {club.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="bg-blue-50 px-2 text-xs text-blue-600 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="text-gray-500 text-xs leading-relaxed flex-1 line-clamp-3">
                  {club.desc}
                </div>
                <button
                  type="button"
                  onClick={() => setDetailClub(club)}
                  className="flex items-center justify-center gap-1.5 w-full py-2 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-100 transition"
                >
                  <FileText className="w-3.5 h-3.5" />
                  查看社团简介
                </button>
                <div className="flex items-center justify-between text-xs pt-2 border-t border-blue-50">
                  <span className="text-blue-600 font-bold">匹配度 {club.match ?? "--"}%</span>
                  <span className="text-gray-400 flex items-center gap-0.5">
                    <Users className="w-3 h-3" /> {club.count}人
                  </span>
                </div>
                {club.recommend && (
                  <div className="text-xs text-emerald-600">理由：{club.recommend}</div>
                )}
                <div className="flex gap-2 mt-2">
                  <button
                    type="button"
                    disabled={applied}
                    onClick={() => handleApply(club.id)}
                    className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-bold transition ${
                      applied
                        ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                        : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
                    }`}
                  >
                    {applied ? "已报名" : "申请报名"}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenChat && onOpenChat(club.presidentName, club.presidentAvatar)}
                    className="flex items-center justify-center gap-1 px-3 py-2.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition text-sm font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    联系团长
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {detailClub && (
        <div
          className="fixed inset-0 z-[90] bg-black/40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="club-detail-title"
          onClick={() => setDetailClub(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-4 top-4 text-2xl text-gray-400 hover:text-blue-600 leading-none"
              onClick={() => setDetailClub(null)}
              aria-label="关闭"
            >
              ×
            </button>
            <div className="flex items-start gap-3 pr-8 mb-4">
              <span className="shrink-0 scale-110">{detailClub.icon}</span>
              <div>
                <h2 id="club-detail-title" className="text-xl font-bold text-gray-900">
                  {detailClub.name}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  在册成员约 <span className="font-semibold text-blue-600">{detailClub.count}</span> 人
                  · 匹配度{" "}
                  <span className="font-semibold text-blue-600">{detailClub.match ?? "--"}%</span>
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {detailClub.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-blue-50 border border-blue-100 text-blue-700 text-xs px-2.5 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="border-t border-blue-50 pt-4">
              <div className="text-sm font-bold text-blue-800 mb-2">社团简介</div>
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                {detailClub.desc}
              </p>
              <p className="text-xs text-gray-400 mt-4 leading-relaxed">
                想了解更多活动安排、面试时间与报名方式，可在「申请报名」后留意站内通知，或参加线下宣讲会。
              </p>
            </div>
            {detailClub.recommend && (
              <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-100 text-sm text-emerald-800">
                <span className="font-semibold">推荐理由：</span>
                {detailClub.recommend}
              </div>
            )}
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                className="flex-1 py-2.5 rounded-lg border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50"
                onClick={() => setDetailClub(null)}
              >
                关闭
              </button>
              <button
                type="button"
                disabled={appliedIds.includes(detailClub.id)}
                onClick={() => {
                  handleApply(detailClub.id);
                  setDetailClub(null);
                }}
                className={`flex-1 py-2.5 rounded-lg font-bold ${
                  appliedIds.includes(detailClub.id)
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {appliedIds.includes(detailClub.id) ? "已报名" : "申请报名"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// == 新 Banner/AI 入口 ==
function BannerSection({ onOpenOnboarding }) {
  return (
    <div className="w-full bg-gradient-to-r from-blue-500 to-blue-300 text-white py-12 px-4 rounded-2xl shadow-xl mb-9 flex flex-col md:flex-row items-center gap-6">
      <div className="text-4xl font-extrabold mb-3 md:mb-0 flex-1 drop-shadow-lg">
        <span>2026社团招新</span>
        <span className="block text-lg mt-2 font-light tracking-wide opacity-90">用 AI，遇见你的专属领域与伙伴</span>
      </div>
      <button
        className="bg-white text-blue-600 font-bold text-lg rounded-full py-3 px-8 shadow hover:bg-blue-100 transition"
        onClick={onOpenOnboarding}
      >
        <Rocket className="inline w-7 h-7 mr-2 -mt-1" />AI 智能匹配助手
      </button>
    </div>
  );
}

// ==== 社团资讯（列表在「2026社团招新」Banner 下方）====
function ClubNewsBoard() {
  const clubNews = [
    {
      title: "无人机竞技社 即将举办《夏季飞行表演赛》",
      date: "2024-06-25",
      desc: "诚邀全校同学观赛，如有兴趣报名加入无人机社欢迎现场咨询报名！",
      link: "#",
    },
    {
      title: "模拟联合国协会 2024新成员招募面试公告",
      date: "2024-06-20",
      desc: "想体验国际交流舞台吗？来“模联”参与面试，提升你的表达与思辨！",
      link: "#",
    },
    {
      title: "燃力健身俱乐部 暑期体能提升营开放报名",
      date: "2024-06-22",
      desc: "为新同学和健身新手量身打造训练课程，名额有限，报名从速！",
      link: "#",
    },
    {
      title: "美术创想社 新生体验课免费开放",
      date: "2024-06-18",
      desc: "不限基础，体验色彩绘画与社团氛围，报名加入还有惊喜小礼物～",
      link: "#",
    },
  ];

  return (
    <section className="bg-white rounded-2xl shadow p-6 mb-7 w-full">
      <div className="text-blue-700 text-xl font-bold mb-3 flex gap-2 items-center">
        <Rocket className="w-6 h-6 text-pink-500" />
        社团资讯
      </div>
      <ul className="divide-y divide-blue-50">
        {clubNews.map((news, idx) => (
          <li key={idx} className="py-3 flex flex-col md:flex-row md:items-center gap-1 md:gap-4">
            <span className="text-xs text-blue-500 min-w-[78px]">{news.date}</span>
            <div className="flex-1">
              <span className="font-semibold text-gray-800">{news.title}</span>
              <span className="block text-gray-500 text-sm mt-0.5">{news.desc}</span>
            </div>
            {news.link && (
              <a
                href={news.link}
                className="mt-1 md:mt-0 text-blue-600 underline text-xs font-bold whitespace-nowrap hover:text-blue-700"
                target="_blank"
                rel="noopener noreferrer"
              >
                查看详情
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

// ==== 首页升级组件（新主页面） ====
function HomePage({ onOpenChat }) {
  // State: 登录、入驻、申请、feed
  const [loginOpen, setLoginOpen] = useState(false);
  const [onboardOpen, setOnboardOpen] = useState(false);
  const [dashOpen, setDashOpen] = useState(false);
  const [feeds, setFeeds] = useState(mockFeeds);
  const [shareOpen, setShareOpen] = useState(false);

  // 虚拟 AI 匹配出的兴趣字段
  const [userProfile, setUserProfile] = useState(null);

  // 实现：根据 onboarding 结果生成“推荐理由”
  function getRecommend(club, profile) {
    if (!profile) return null;
    if (profile.major && club.tags.find(t => t.includes("科技")) && profile.major === "计算机科学") {
      return `你的专业背景为${profile.major}，社团专注#科技，更适合你！`;
    }
    if (profile.time && profile.time === "周三下午" && club.name === "燃力健身俱乐部") {
      return "大部分活动安排在你空闲的周三下午，时间契合度高。";
    }
    if (profile.purpose && club.tags.some(t => t.includes("公益")) && profile.purpose === "公益") {
      return "公益理念契合，同频社团，适合你！";
    }
    return `与你的兴趣匹配度较高，快报名试试吧！`;
  }

  // 这里模拟动态带"推荐理由"的热门社团
  const hotClubsMock = clubs.map((cl) => ({
    ...cl,
    recommend: userProfile ? getRecommend(cl, userProfile) : null,
  }));

  // feed 新增
  function handlePostFeed(newFeed) {
    setFeeds(f => [newFeed, ...f]);
  }

  return (
    <div>
      <BannerSection onOpenOnboarding={() => setOnboardOpen(true)} />

      {/* 热门社团推荐（左）与社团资讯（右）并列 */}
      <div className="mt-6 mb-8 flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
        <div className="w-full lg:flex-1 min-w-0">
          <div className="font-bold text-2xl text-blue-700 flex gap-2 items-center mb-3">
            <Rocket className="w-6 h-6" />热门社团推荐
          </div>
          <HotClubsRow clubs={hotClubsMock} onOpenChat={onOpenChat} />
        </div>
        <aside className="w-full lg:w-[380px] lg:flex-shrink-0 [&_section]:mb-0">
          <ClubNewsBoard />
        </aside>
      </div>

      {/* 分享广场区块 */}
      <div className="mt-6 pb-24">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xl font-bold text-blue-700 flex items-center gap-2">
            <MessageCircle className="w-6 h-6"/>社团生活分享
          </div>
          <button
            className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-full font-bold shadow hover:bg-blue-700 transition"
            onClick={() => setShareOpen(true)}
          >
            <PlusCircle className="w-5 h-5" />我也要分享
          </button>
        </div>
        <div className="columns-1 sm:columns-2 md:columns-3 gap-6">
          {feeds.map((feed, i) => (
            <FeedCard feed={feed} key={i} />
          ))}
        </div>
      </div>

{/* ========== 新增独立板块：团长直连 ========== */}
<div className="mt-12 mb-8">
  <div className="flex items-center justify-between mb-4">
    <div className="text-xl font-bold text-blue-700 flex items-center gap-2">
      <MessageCircle className="w-6 h-6" />
      团长直连 · 在线答疑
    </div>
    <span className="text-xs text-gray-400">点击咨询，团长会尽快回复</span>
  </div>
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
    {clubs.map((club) => (
      <div
        key={club.id}
        className="bg-white rounded-xl shadow p-3 flex flex-col items-center text-center hover:shadow-md transition cursor-pointer"
        onClick={() => onOpenChat && onOpenChat(club.presidentName, club.presidentAvatar)}
      >
        <img
          src={club.presidentAvatar || "https://placehold.co/60x60/3B82F6/FFF?text=团长"}
          alt={club.presidentName}
          className="w-14 h-14 rounded-full object-cover border-2 border-blue-200 mb-2"
        />
        <div className="font-bold text-gray-800 text-sm">{club.name}</div>
        <div className="text-xs text-blue-600 mt-1">{club.presidentName}</div>
        <button className="mt-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold hover:bg-blue-100 transition flex items-center gap-1">
          <MessageCircle className="w-3 h-3" />
          咨询
        </button>
      </div>
    ))}
  </div>
</div>

      {/* 底部浮动快捷入口 */}
      <div className="fixed bottom-4 right-4 flex flex-col gap-4 z-[101]">
        <button
          className="bg-blue-600 hover:bg-blue-700 shadow-lg text-white px-4 py-3 rounded-full font-bold text-base flex items-center gap-2"
          onClick={()=>setDashOpen(true)}
        >
          <UserCircle className="w-5 h-5" /> 我的申请
        </button>
        <button
          className="bg-white shadow px-4 py-2 rounded-full text-blue-600 font-bold border border-blue-400 hover:bg-blue-50"
          onClick={()=>setLoginOpen(true)}
        >
          登录/注册
        </button>
      </div>

      {/* Modal 区块 */}
      <OnboardingModal
        open={onboardOpen}
        onClose={()=>setOnboardOpen(false)}
        onSubmit={(profile)=>{
          setUserProfile(profile);
          setOnboardOpen(false);
        }}
      />
      <LoginModal open={loginOpen} onClose={()=>setLoginOpen(false)} />
      <MyApplications open={dashOpen} onClose={()=>setDashOpen(false)} />
      <ShareModal open={shareOpen} onClose={()=>setShareOpen(false)} onPost={handlePostFeed} />
    </div>
  );
}

// ========== CreateMyClubModal 组件 ===========
function CreateMyClubModal({ open, onClose, onSuccess }) {
  const CATEGORY_LIST = [
    { label: "体育", value: "sports" },
    { label: "艺术", value: "art" },
    { label: "学术", value: "academic" },
    { label: "科技", value: "tech" },
    { label: "公益", value: "public" },
    { label: "文娱", value: "culture" },
  ];
  const [form, setForm] = useState({
    name: "",
    category: "",
    desc: "",
    tags: "",
    contact: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      onSuccess?.();
      setTimeout(() => {
        setSubmitted(false);
        onClose();
        setForm({
          name: "",
          category: "",
          desc: "",
          tags: "",
          contact: "",
        });
      }, 1500);
    }, 1000);
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-[95vw] p-8 flex flex-col gap-5 relative animate-fadeIn">
        <button
          className="absolute right-4 top-4 text-gray-400 hover:text-blue-600 text-xl"
          onClick={onClose}
          aria-label="关闭"
        >
          ×
        </button>
        <div className="flex items-center gap-2 mb-2">
          <Crown className="text-amber-400 w-7 h-7" />
          <div className="text-lg font-bold text-blue-700">创建我的社团 · 社长入驻</div>
        </div>
        {submitted ? (
          <div className="flex flex-col items-center py-10 animate-fadeIn">
            <Crown className="text-amber-500 w-10 h-10 mb-3" />
            <div className="text-xl font-bold text-emerald-700 mb-2">创建成功！</div>
            <div className="text-gray-500 text-center">请耐心等待学校团委审核，审核结果将会以站内信或联系方式通知您~</div>
          </div>
        ) : (
          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-blue-600 font-bold mb-1 flex items-center gap-1" htmlFor="club-name">
                <BookOpen className="w-4 h-4" /> 社团名称
              </label>
              <input
                id="club-name"
                name="name"
                type="text"
                required
                autoFocus
                className="w-full border border-blue-100 rounded-lg px-4 py-2 text-base focus:border-blue-400 focus:ring-2 focus:ring-blue-100 mb-1"
                placeholder="请输入社团全称"
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-blue-600 font-bold mb-1 flex items-center gap-1" htmlFor="club-category">
                <Tag className="w-4 h-4" /> 社团分类
              </label>
              <select
                id="club-category"
                name="category"
                required
                className="w-full border border-blue-100 rounded-lg px-4 py-2 text-base focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                value={form.category}
                onChange={handleChange}
              >
                <option value="" disabled>请选择分类</option>
                {CATEGORY_LIST.map((cat) => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-blue-600 font-bold mb-1 flex items-center gap-1" htmlFor="club-desc">
                <Pencil className="w-4 h-4" /> 社团简介
              </label>
              <textarea
                id="club-desc"
                name="desc"
                required
                className="w-full border border-blue-100 rounded-lg px-4 py-2 text-base focus:border-blue-400 focus:ring-2 focus:ring-blue-100 resize-none min-h-[60px]"
                maxLength={120}
                placeholder="一句话介绍社团理念/主要活动…"
                value={form.desc}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-blue-600 font-bold mb-1 flex items-center gap-1" htmlFor="club-tags">
                <Tag className="w-4 h-4" /> 招新标签
              </label>
              <input
                id="club-tags"
                name="tags"
                type="text"
                className="w-full border border-blue-100 rounded-lg px-4 py-2 text-base focus:border-blue-400 focus:ring-2 focus:ring-blue-100 mb-1"
                placeholder="例：#零基础 #需要面试，用逗号分隔"
                value={form.tags}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-blue-600 font-bold mb-1 flex items-center gap-1" htmlFor="club-contact">
                <Phone className="w-4 h-4" /> 社长联系方式
              </label>
              <input
                id="club-contact"
                name="contact"
                type="text"
                required
                className="w-full border border-blue-100 rounded-lg px-4 py-2 text-base focus:border-blue-400 focus:ring-2 focus:ring-blue-100 mb-1"
                placeholder="微信/QQ/手机号等"
                value={form.contact}
                onChange={handleChange}
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className={`mt-2 py-2.5 rounded-lg bg-blue-600 text-white font-bold text-lg shadow hover:bg-blue-700 transition ${
                submitting ? "opacity-60 cursor-not-allowed" : ""
              }`}
            >
              {submitting ? "提交中..." : "提交审核"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// ========== 团长直连沟通浮动聊天窗口组件 ===========
const MOCK_CHAT_DIALOGUES = [
  {
    from: "user",
    text: "请问零基础可以报街舞社吗？",
    avatar: "https://placehold.co/32x32/316FFA/FFF?text=新",
  },
  {
    from: "president",
    text: "完全可以的，我们每周都有零基础教学，非常欢迎！",
    avatar: "https://placehold.co/32x32/E592C6/FFF?text=团",
  },
  {
    from: "user",
    text: "需要准备什么材料/报名流程？",
    avatar: "https://placehold.co/32x32/316FFA/FFF?text=新",
  },
  {
    from: "president",
    text: "报名只需填写基本信息，欢迎下周来试课！",
    avatar: "https://placehold.co/32x32/E592C6/FFF?text=团",
  },
];
function PresidentChatWindow({ open, onClose, presidentName, presidentAvatar }) {
  const [messages, setMessages] = useState(MOCK_CHAT_DIALOGUES);
  const [input, setInput] = useState("");
  if (!open) return null;

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        from: "user",
        text: input,
        avatar: "https://placehold.co/32x32/316FFA/FFF?text=我",
      },
    ]);
    setInput("");
    // 模拟团长回复
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: "president",
          text: "已收到您的消息，会尽快回复哦～",
          avatar: presidentAvatar || "https://placehold.co/32x32/E592C6/FFF?text=团",
        },
      ]);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[130] w-[95vw] max-w-xs md:max-w-sm bg-white ring-2 ring-blue-200 rounded-xl shadow-2xl flex flex-col overflow-hidden animate-fadeIn">
      {/* 顶部 */}
      <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-400 text-white shadow-sm">
        <img src={presidentAvatar || "https://placehold.co/32x32/E592C6/FFF?text=团"} alt="" className="w-8 h-8 rounded-full border-2 border-white" />
        <div>
          <div className="font-bold text-base">{presidentName || "社团团长"}（在线）</div>
          <div className="text-xs opacity-80">有问必答</div>
        </div>
        <button
          className="ml-auto text-white/80 hover:text-white text-lg"
          onClick={onClose}
          aria-label="关闭"
        >
          ×
        </button>
      </div>
      {/* 聊天内容 */}
      <div className="flex-1 px-4 py-3 space-y-2 overflow-y-auto max-h-72 bg-blue-50/40">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex items-end gap-2 ${
              msg.from === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {msg.from === "president" && (
              <img src={msg.avatar} alt="president" className="w-7 h-7 rounded-full border" />
            )}
            <div
              className={`rounded-lg px-3 py-1.5 text-sm ${
                msg.from === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-blue-700 border border-blue-100"
              }`}
            >
              {msg.text}
            </div>
            {msg.from === "user" && (
              <img src={msg.avatar} alt="me" className="w-7 h-7 rounded-full border" />
            )}
          </div>
        ))}
      </div>
      {/* 输入框 */}
      <div className="flex items-center gap-1 px-3 py-2 border-t border-blue-100 bg-white">
        <input
          className="flex-1 px-3 py-2 rounded-lg border border-blue-200 focus:border-blue-500 text-sm"
          placeholder="请输入您的问题…"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
        />
        <button
          className="p-2 text-blue-600 hover:bg-blue-100 rounded-full"
          onClick={handleSend}
          aria-label="发送"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

// ========== 根组件 App ==========
export default function App() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatPresidentName, setChatPresidentName] = useState("");
  const [chatPresidentAvatar, setChatPresidentAvatar] = useState("");

  return (
    <div className="bg-blue-50 min-h-screen pb-16">
      {/* 顶部导航栏 */}
      <div className="w-full bg-white/80 shadow-sm sticky top-0 z-[110] flex items-center gap-2 py-3 px-4">
        <div className="text-blue-700 font-extrabold text-lg tracking-tight flex items-center gap-2">
          <Crown className="w-6 h-6 text-amber-400" />
          社团招新平台
        </div>
        <div className="flex-1"></div>
        <button
          className="flex items-center gap-2 px-3 py-1.5 border border-blue-200 rounded-full bg-white hover:bg-blue-50 text-blue-700 font-bold shadow transition"
          onClick={() => setShowCreateModal(true)}
        >
          <PlusCircle className="w-5 h-5" />
          创建社团
        </button>
      </div>
      {/* 主体页面内容 */}
      <div className="max-w-6xl mx-auto px-2 py-5">
        <HomePage
          onOpenChat={(name, avatar) => {
            setChatPresidentName(name);
            setChatPresidentAvatar(avatar);
            setShowChat(true);
          }}
        />
        {/* 创建社团模态框 */}
        <CreateMyClubModal
          open={showCreateModal}
          onClose={() => setShowCreateModal(false)}
        />
        {/* 团长聊天窗口 */}
        <PresidentChatWindow
          open={showChat}
          onClose={() => setShowChat(false)}
          presidentName={chatPresidentName}
          presidentAvatar={chatPresidentAvatar}
        />
      </div>
    </div>
  );
}