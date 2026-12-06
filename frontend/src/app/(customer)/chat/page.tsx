"use client";

import React, { useState, useRef, useEffect, useSyncExternalStore } from "react";
import {
  DotMatrix,
  type DotMatrixState,
} from "@/components/ui/dot-matrix";
import {
  PaperPlaneRight,
  User,
  Sparkle,
  CheckCircle,
  Warning,
  Wrench,
  ThumbsUp,
  ThumbsDown,
  Wallet,
  ChartPieSlice,
  HandCoins,
  Headset,
  ArrowRight,
  Trash,
  ShieldCheck,
} from "@phosphor-icons/react";
import { useAuth } from "@/lib/auth-context";
import {
  apiClient,
  getToken,
  type ChatToolCall,
  type HandoffReason,
} from "@/lib/api-client";

interface ChatMessage {
  id: string;
  sessionId: string;
  sender: "user" | "ai" | "system";
  content: string;
  timestamp: string;
  toolCalls?: ChatToolCall[];
  model?: string;
  isError?: boolean;
}

// Hook kiểm tra client-mount an toàn
const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

// Bảng màu chuẩn theo Design System (đồng bộ với Dashboard)
const C = {
  primary: "#285C4D", // Forest Green
  blue: "#4C8DAE", // Info Blue
  yellow: "#D3B56B", // Earth Yellow
  sage: "#6E9C76", // Mint Sage
  coral: "#D38873", // Coral Red
  bronze: "#AA7B33", // Bronze
  teal: "#287681", // Teal
  slate: "#8B928D", // Slate Gray
} as const;

// CSS chuyển động đồng bộ ngôn ngữ với Dashboard + loang màu nền dịu
const CHAT_CSS = `
@keyframes ch-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@keyframes ch-msg { from { opacity: 0; transform: translateY(8px) scale(0.99); } to { opacity: 1; transform: none; } }
@keyframes ch-ring { 0% { transform: scale(1); opacity: .45; } 80%,100% { transform: scale(2.2); opacity: 0; } }
@keyframes ch-shine { from { transform: translateX(-130%) skewX(-18deg); } to { transform: translateX(280%) skewX(-18deg); } }
@keyframes ch-glow { 0%,100% { opacity: 0.55; transform: scale(1); } 50% { opacity: 0.85; transform: scale(1.06); } }
.ch-rise { opacity: 0; animation: ch-rise .5s cubic-bezier(.22,.61,.36,1) forwards; animation-delay: var(--d, 0ms); }
.ch-msg { animation: ch-msg .32s cubic-bezier(.22,.61,.36,1) both; }
.ch-ring { animation: ch-ring 2s ease-out infinite; }
.ch-glow { animation: ch-glow 7s ease-in-out infinite; }
.ch-btn { position: relative; overflow: hidden; }
.ch-btn::after { content: ""; position: absolute; inset: 0; width: 35%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.3), transparent); transform: translateX(-130%) skewX(-18deg); }
.ch-btn:hover::after { animation: ch-shine .9s ease-out; }
@media (prefers-reduced-motion: reduce) {
  .ch-rise, .ch-msg { opacity: 1; animation: none; }
  .ch-ring, .ch-glow { animation: none; }
  .ch-btn:hover::after { animation: none; }
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
`;

const delay = (ms: number) =>
  ({ ["--d" as string]: `${ms}ms` }) as React.CSSProperties;

// Nền vàng sáng thì icon dùng màu tối cho dễ nhìn
const iconColorOn = (bg: string) => (bg === C.yellow ? "#16201C" : "#FFFFFF");

function IconChip({
  color,
  size = 32,
  children,
}: {
  color: string;
  size?: number;
  children: React.ReactNode;
}) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-md"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        color: iconColorOn(color),
      }}
    >
      {children}
    </span>
  );
}

// Các thẻ gợi ý nhanh kết hợp thông tin hữu ích cho người dùng
const QUICK_ACTIONS = [
  {
    prompt: "Số dư hiện tại của tôi là bao nhiêu?",
    shortLabel: "Số dư của tôi?",
    title: "Kiểm tra số dư",
    metric: "Số dư & Tài khoản",
    desc: "Xem tiền khả dụng, biến động mới nhất và số tài khoản",
    color: C.primary,
    icon: <Wallet size={16} weight="fill" />,
  },
  {
    prompt: "Phân tích chi tiêu tháng này giúp tôi",
    shortLabel: "Phân tích chi tiêu",
    title: "Chi tiêu tháng này",
    metric: "Theo từng danh mục",
    desc: "Biết khoản nào chiếm nhiều nhất và so sánh ngân sách",
    color: C.coral,
    icon: <ChartPieSlice size={16} weight="fill" />,
  },
  {
    prompt: "Tư vấn gói vay tiêu dùng phù hợp với tôi",
    shortLabel: "Tư vấn khoản vay",
    title: "Tính thử khoản vay",
    metric: "Lãi suất & Trả góp",
    desc: "Ước tính hạn mức tối đa và số tiền gốc lãi hàng tháng",
    color: C.blue,
    icon: <HandCoins size={16} weight="fill" />,
  },
];

// Format giờ từ ISO timestamp
const formatTime = (isoString?: string) => {
  if (!isoString) {
    return new Date().toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  try {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) {
      return new Date().toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    return date.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "10:30";
  }
};

// Render nội dung tin nhắn hỗ trợ **in đậm** và *in nghiêng*
const renderFormattedContent = (content: string) => {
  const lines = content.split("\n");
  return lines.map((line, lineIndex) => {
    const parts = line.split(/(\*\*.*?\*\*|\*[^*]+?\*)/g);
    return (
      <React.Fragment key={lineIndex}>
        {parts.map((part, index) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={index} className="font-bold text-neutral-900">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
            return (
              <em key={index} className="mt-1 block text-xs italic text-neutral-600">
                {part.slice(1, -1)}
              </em>
            );
          }
          return <span key={index}>{part}</span>;
        })}
        {lineIndex < lines.length - 1 && <br />}
      </React.Fragment>
    );
  });
};

const INITIAL_WELCOME_MSG: ChatMessage = {
  id: "MSG-WELCOME-01",
  sessionId: "SESS-LIVE",
  sender: "ai",
  content:
    "Chào bạn, mình là trợ lý tài chính của **VietDigiBank**. Bạn cần xem **số dư**, kiểm tra **các khoản đã chi** hay tính thử **khoản vay** thì cứ nhắn bên dưới nhé.",
  timestamp: new Date().toISOString(),
};

export default function ChatPage() {
  const isMounted = useIsClient();
  const { user } = useAuth();

  const [messages, setMessages] = useState<ChatMessage[]>(() => [INITIAL_WELCOME_MSG]);
  const [inputMessage, setInputMessage] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [isHandingOff, setIsHandingOff] = useState(false);
  const [handoffNotice, setHandoffNotice] = useState<string | null>(null);
  const [handoffError, setHandoffError] = useState<string | null>(null);

  // State đánh giá CSAT cho từng câu trả lời
  const [feedbackByMsgId, setFeedbackByMsgId] = useState<
    Record<
      string,
      { type: "helpful" | "not_helpful"; reason?: string; flagged?: boolean }
    >
  >({});
  const [activeDislikeMsgId, setActiveDislikeMsgId] = useState<string | null>(null);
  const [dislikeReason, setDislikeReason] = useState<string>("Sai số liệu");
  const [submittingCsatMsgId, setSubmittingCsatMsgId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef<number>(1);

  const dotMatrixState: DotMatrixState = isThinking ? "thinking" : "idle";
  const hasUserMessages = messages.some((m) => m.sender === "user");

  const scrollToBottom = (smooth = true) => {
    messagesEndRef.current?.scrollIntoView({
      behavior: smooth ? "smooth" : "auto",
    });
  };

  useEffect(() => {
    scrollToBottom(true);
  }, [messages, isThinking]);

  const handleClearChat = () => {
    if (isThinking) return;
    setMessages([
      {
        ...INITIAL_WELCOME_MSG,
        timestamp: new Date().toISOString(),
      },
    ]);
    setHandoffNotice(null);
    setHandoffError(null);
    setActiveDislikeMsgId(null);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const content = (textToSend ?? inputMessage).trim();
    if (!content || isThinking) return;

    msgCounterRef.current += 1;
    const userMsg: ChatMessage = {
      id: `USER-${msgCounterRef.current}`,
      sessionId: "SESS-LIVE",
      sender: "user",
      content,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsThinking(true);

    try {
      const token = getToken();
      const response = await apiClient.sendChatMessage(content, token, user?.id);

      msgCounterRef.current += 1;
      const aiMsg: ChatMessage = {
        id: `AI-${msgCounterRef.current}`,
        sessionId: "SESS-LIVE",
        sender: "ai",
        content: response.reply,
        timestamp: new Date().toISOString(),
        toolCalls: response.tool_calls,
        model: response.model,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: unknown) {
      const errMessage =
        err instanceof Error ? err.message : "Mất kết nối với máy chủ.";

      msgCounterRef.current += 1;
      const errorMsg: ChatMessage = {
        id: `AI-ERR-${msgCounterRef.current}`,
        sessionId: "SESS-LIVE",
        sender: "ai",
        content: `Mình chưa lấy được dữ liệu lúc này (${errMessage}). Bạn thử gửi lại câu hỏi hoặc bấm nút bên dưới để gặp nhân viên hỗ trợ trực tiếp nhé.`,
        timestamp: new Date().toISOString(),
        isError: true,
      };

      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage();
  };

  const handleHandoff = async (overrideReason?: HandoffReason) => {
    if (isHandingOff) return;
    setIsHandingOff(true);
    setHandoffError(null);
    setHandoffNotice(null);

    try {
      const token = getToken();
      const recentSnippets = messages
        .slice(-3)
        .map(
          (m) =>
            `${m.sender === "user" ? "Khách" : "Trợ lý"}: ${m.content.slice(0, 120)}`
        )
        .join(" | ");

      const lastUserText =
        [...messages].reverse().find((m) => m.sender === "user")?.content || "";
      const autoReason: HandoffReason =
        overrideReason ||
        (lastUserText.toLowerCase().includes("gian lận") ||
        lastUserText.toLowerCase().includes("lừa đảo")
          ? "fraud_related"
          : "customer_requested");

      const res = await apiClient.createHandoff(
        {
          reason: autoReason,
          context:
            recentSnippets ||
            "Khách hàng cần gặp nhân viên hỗ trợ từ màn hình chat.",
        },
        token
      );

      const confirmMsg = `Đã chuyển yêu cầu (mã ${res.request_id}). Nhân viên tổng đài sẽ gọi hoặc nhắn lại cho bạn trong khoảng 15 phút.`;
      setHandoffNotice(confirmMsg);

      msgCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `SYS-HND-${msgCounterRef.current}`,
          sessionId: "SESS-LIVE",
          sender: "ai",
          content: confirmMsg,
          timestamp: new Date().toISOString(),
        },
      ]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Chưa gửi được yêu cầu gặp nhân viên, bạn thử bấm lại nhé.";
      setHandoffError(msg);
    } finally {
      setIsHandingOff(false);
    }
  };

  // Gửi đánh giá CSAT "Đúng ý"
  const handleHelpfulClick = async (msg: ChatMessage, msgIndex: number) => {
    if (submittingCsatMsgId || feedbackByMsgId[msg.id]) return;
    setSubmittingCsatMsgId(msg.id);
    setActiveDislikeMsgId(null);

    try {
      const token = getToken();
      const prevUserMsg = [...messages.slice(0, msgIndex)]
        .reverse()
        .find((m) => m.sender === "user")?.content;

      await apiClient.submitCSAT(
        {
          message_id: msg.id,
          score: 5,
          comment: "Hữu ích",
          user_message: prevUserMsg,
          ai_response: msg.content,
        },
        token
      );

      setFeedbackByMsgId((prev) => ({
        ...prev,
        [msg.id]: { type: "helpful" },
      }));
    } catch (err: unknown) {
      const errText =
        err instanceof Error ? err.message : "Chưa gửi được đánh giá.";
      setHandoffError(errText);
    } finally {
      setSubmittingCsatMsgId(null);
    }
  };

  // Gửi đánh giá CSAT "Chưa ổn" kèm lý do
  const handleSubmitDislike = async (msg: ChatMessage, msgIndex: number) => {
    if (submittingCsatMsgId || feedbackByMsgId[msg.id]) return;
    setSubmittingCsatMsgId(msg.id);

    try {
      const token = getToken();
      const prevUserMsg = [...messages.slice(0, msgIndex)]
        .reverse()
        .find((m) => m.sender === "user")?.content;

      const res = await apiClient.submitCSAT(
        {
          message_id: msg.id,
          score: 1,
          comment: dislikeReason,
          user_message: prevUserMsg,
          ai_response: msg.content,
        },
        token
      );

      setFeedbackByMsgId((prev) => ({
        ...prev,
        [msg.id]: {
          type: "not_helpful",
          reason: dislikeReason,
          flagged: res.flagged_for_review,
        },
      }));
      setActiveDislikeMsgId(null);
    } catch (err: unknown) {
      const errText =
        err instanceof Error ? err.message : "Chưa gửi được đánh giá.";
      setHandoffError(errText);
    } finally {
      setSubmittingCsatMsgId(null);
    }
  };

  if (!isMounted) return null;

  return (
    <div className="relative mx-auto flex h-[calc(100dvh-130px)] w-full max-w-6xl flex-col overflow-hidden rounded-lg bg-surface shadow-sm ring-1 ring-neutral-900/5 md:h-[calc(100dvh-90px)]">
      <style>{CHAT_CSS}</style>

      {/* ======================================================== */}
      {/* 1. Header Khung Chat (Đồng bộ style Banner Dashboard)    */}
      {/* ======================================================== */}
      <header className="relative z-10 flex h-15 flex-shrink-0 items-center justify-between overflow-hidden border-b border-neutral-200/80 bg-surface px-4 md:px-5">
        {/* Mảng vát chéo màu nền đồng bộ Dashboard */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-secondary/60 [clip-path:polygon(24%_0,100%_0,100%_100%,0_100%)] md:block"
          aria-hidden="true"
        />

        <div className="relative flex items-center gap-3">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
            <DotMatrix state={dotMatrixState} className="h-5 w-5 text-primary" />
          </div>

          <div className="flex flex-col justify-center leading-tight">
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-bold tracking-tight text-neutral-900 md:text-base">
                Hỏi đáp tài chính VietDigiBank
              </h1>
              <span className="hidden items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-[11px] font-semibold text-primary sm:inline-flex">
                <Sparkle size={11} weight="fill" style={{ color: C.bronze }} />
                Trợ lý AI
              </span>
            </div>
            <div className="mt-0.5 flex items-center gap-2 text-[11px] text-neutral-600">
              <span className="relative flex h-2 w-2">
                <span className="ch-ring absolute inset-0 rounded-full bg-emerald-600/50" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span>
                {isThinking
                  ? "Đang kiểm tra số liệu của bạn..."
                  : `Sẵn sàng hỗ trợ ${user?.fullName ? user.fullName : "bạn"}`}
              </span>
            </div>
          </div>
        </div>

        <div className="relative flex items-center gap-2">
          {hasUserMessages && (
            <button
              type="button"
              onClick={handleClearChat}
              disabled={isThinking}
              title="Làm mới cuộc trò chuyện"
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-white px-2.5 text-xs font-semibold text-neutral-700 ring-1 ring-neutral-900/10 transition-colors hover:bg-neutral-50 hover:text-neutral-900 disabled:opacity-50 cursor-pointer"
            >
              <Trash size={14} weight="bold" style={{ color: C.coral }} />
              <span className="hidden md:inline">Xóa lịch sử</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => handleHandoff()}
            disabled={isHandingOff}
            className="inline-flex h-8 items-center gap-2 rounded-md bg-white px-2.5 text-xs font-semibold text-neutral-800 shadow-2xs ring-1 ring-neutral-900/10 transition-colors hover:bg-secondary disabled:opacity-60 cursor-pointer"
          >
            <IconChip color={C.teal} size={20}>
              <Headset size={12} weight="fill" />
            </IconChip>
            <span className="hidden sm:inline">
              {isHandingOff ? "Đang kết nối..." : "Gặp nhân viên"}
            </span>
          </button>
        </div>
      </header>

      {/* Thông báo Hand-off thành công */}
      {handoffNotice && (
        <div className="z-10 flex flex-shrink-0 items-center gap-2.5 border-b border-neutral-200/80 bg-secondary/90 px-4 py-2 text-xs font-medium text-neutral-900 md:px-5">
          <IconChip color={C.sage} size={20}>
            <CheckCircle size={13} weight="fill" />
          </IconChip>
          <span>{handoffNotice}</span>
        </div>
      )}

      {/* Thông báo lỗi Hand-off / CSAT */}
      {handoffError && (
        <div className="z-10 flex flex-shrink-0 items-center justify-between gap-2 border-b border-red-200/70 bg-red-50/90 px-4 py-2 text-xs font-medium text-red-800 md:px-5">
          <div className="flex items-center gap-2">
            <IconChip color={C.coral} size={20}>
              <Warning size={13} weight="fill" />
            </IconChip>
            <span>{handoffError}</span>
          </div>
          <button
            type="button"
            onClick={() => handleHandoff()}
            className="rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-red-800 ring-1 ring-red-200 hover:bg-red-100 cursor-pointer"
          >
            Thử lại
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. Khung Nội dung Chat (Có hiệu ứng loang màu hệ thống)  */}
      {/* ======================================================== */}
      <div
        ref={chatContainerRef}
        className="no-scrollbar relative flex-1 space-y-3 overflow-y-auto bg-[#FAFAF8] p-3.5 md:p-5"
      >
        {/* Hiệu ứng loang màu nhẹ theo bảng màu Design System */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="ch-glow absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl"
            style={{
              background: `radial-gradient(circle, ${C.sage}28 0%, ${C.primary}12 55%, transparent 75%)`,
            }}
          />
          <div
            className="ch-glow absolute -bottom-24 -left-20 h-72 w-72 rounded-full blur-3xl"
            style={{
              background: `radial-gradient(circle, ${C.teal}1F 0%, ${C.blue}10 55%, transparent 75%)`,
              animationDelay: "-3.5s",
            }}
          />
        </div>

        {/* Thẻ gợi ý thông tin hữu ích gọn gàng ở đầu phiên chat (không hình vẽ thừa, không viền màu) */}
        {!hasUserMessages && (
          <section
            className="ch-rise relative z-10 rounded-lg bg-surface/95 p-3.5 shadow-sm ring-1 ring-neutral-900/5 backdrop-blur-xs"
            style={delay(40)}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-2.5">
              <div className="flex items-center gap-2">
                <IconChip color={C.primary} size={24}>
                  <ShieldCheck size={14} weight="fill" />
                </IconChip>
                <span className="text-xs font-bold text-neutral-900">
                  Tra cứu trực tiếp từ dữ liệu tài khoản của bạn
                </span>
              </div>
              <span className="text-[11px] text-neutral-500">
                Chọn nhanh nội dung cần xem bên dưới
              </span>
            </div>

            {/* 3 thẻ tác vụ nhanh đồng bộ card Dashboard */}
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {QUICK_ACTIONS.map((item, idx) => (
                <button
                  key={item.prompt}
                  type="button"
                  onClick={() => handleSendMessage(item.prompt)}
                  disabled={isThinking}
                  style={delay(80 + idx * 60)}
                  className="ch-rise group flex flex-col justify-between rounded-lg bg-neutral-50/90 p-3 text-left ring-1 ring-neutral-900/5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md disabled:opacity-50 cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <IconChip color={item.color} size={28}>
                          {item.icon}
                        </IconChip>
                        <span className="text-xs font-bold text-neutral-900">
                          {item.title}
                        </span>
                      </div>
                      <ArrowRight
                        size={13}
                        weight="bold"
                        className="shrink-0 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                      />
                    </div>
                    <p className="mt-2 text-[11px] leading-relaxed text-neutral-600">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between border-t border-neutral-200/60 pt-2 text-[10px]">
                    <span className="font-semibold text-neutral-500">
                      {item.metric}
                    </span>
                    <span className="font-semibold text-primary group-hover:underline">
                      Hỏi ngay
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Danh sách tin nhắn */}
        {messages.map((msg, msgIndex) => {
          const isUser = msg.sender === "user";
          const showCsat =
            !isUser &&
            !msg.isError &&
            msg.id !== "MSG-WELCOME-01" &&
            !msg.id.startsWith("SYS-HND-");
          const submittedFeedback = feedbackByMsgId[msg.id];
          const isDislikeOpen = activeDislikeMsgId === msg.id;

          return (
            <div
              key={msg.id}
              className={`ch-msg relative z-10 flex w-full ${
                isUser ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`flex max-w-[88%] items-end gap-2.5 sm:max-w-[78%] md:max-w-[72%] ${
                  isUser ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* Avatar người gửi */}
                {!isUser ? (
                  <div
                    className="mb-5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md text-white shadow-2xs"
                    style={{
                      backgroundColor: msg.isError ? C.coral : C.primary,
                    }}
                  >
                    {msg.isError ? (
                      <Warning size={15} weight="fill" />
                    ) : (
                      <Sparkle size={15} weight="fill" style={{ color: C.yellow }} />
                    )}
                  </div>
                ) : (
                  <div
                    className="mb-5 hidden h-8 w-8 flex-shrink-0 items-center justify-center rounded-md text-white shadow-2xs sm:flex"
                    style={{ backgroundColor: C.teal }}
                  >
                    <User size={15} weight="fill" />
                  </div>
                )}

                {/* Bong bóng chat gọn gàng, không viền màu nặng */}
                <div className="flex flex-col">
                  <div
                    className={`rounded-lg px-3.5 py-2.5 text-sm leading-relaxed shadow-2xs ${
                      isUser
                        ? "rounded-br-none bg-secondary text-neutral-900 font-medium ring-1 ring-neutral-900/5"
                        : msg.isError
                        ? "rounded-bl-none bg-red-50 text-red-900 ring-1 ring-red-200/70"
                        : "rounded-bl-none bg-white text-neutral-900 ring-1 ring-neutral-900/5"
                    }`}
                  >
                    {renderFormattedContent(msg.content)}

                    {/* Nút gặp nhân viên khi AI báo lỗi */}
                    {!isUser && msg.isError && (
                      <div className="mt-2.5 border-t border-red-200/70 pt-2">
                        <button
                          type="button"
                          onClick={() => handleHandoff("ai_uncertain")}
                          disabled={isHandingOff}
                          className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-red-800 ring-1 ring-red-200 transition-colors hover:bg-red-100 disabled:opacity-60 cursor-pointer"
                        >
                          <Headset size={14} weight="bold" style={{ color: C.coral }} />
                          <span>Gặp nhân viên hỗ trợ</span>
                        </button>
                      </div>
                    )}

                    {/* Badge công cụ tra cứu đã dùng */}
                    {!isUser && msg.toolCalls && msg.toolCalls.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-neutral-100 pt-2">
                        {msg.toolCalls.map((tc, i) => (
                          <span
                            key={`${msg.id}-tool-${i}`}
                            className="inline-flex items-center gap-1 rounded-md bg-neutral-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-neutral-700 ring-1 ring-neutral-900/5"
                          >
                            <Wrench size={11} weight="fill" style={{ color: C.teal }} />
                            <span>{tc.tool}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <span
                    className={`mt-1 px-1 text-[11px] text-neutral-500 ${
                      isUser ? "text-right" : "text-left"
                    }`}
                  >
                    {formatTime(msg.timestamp)}
                  </span>

                  {/* Đánh giá mức độ hài lòng (CSAT) */}
                  {showCsat && (
                    <div className="mt-1.5 space-y-1.5 px-0.5">
                      {!submittedFeedback ? (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            disabled={submittingCsatMsgId === msg.id}
                            onClick={() => handleHelpfulClick(msg, msgIndex)}
                            className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 ring-1 ring-neutral-900/10 transition-colors hover:bg-emerald-50/70 disabled:opacity-50 cursor-pointer"
                          >
                            <ThumbsUp
                              size={13}
                              weight="fill"
                              style={{ color: C.sage }}
                            />
                            <span>Đúng ý</span>
                          </button>

                          <button
                            type="button"
                            disabled={submittingCsatMsgId === msg.id}
                            onClick={() => {
                              setDislikeReason("Sai số liệu");
                              setActiveDislikeMsgId(
                                isDislikeOpen ? null : msg.id
                              );
                            }}
                            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium ring-1 transition-colors disabled:opacity-50 cursor-pointer ${
                              isDislikeOpen
                                ? "bg-amber-50 text-amber-900 ring-amber-200"
                                : "bg-white text-neutral-700 ring-neutral-900/10 hover:bg-red-50/70"
                            }`}
                          >
                            <ThumbsDown
                              size={13}
                              weight="fill"
                              style={{ color: C.coral }}
                            />
                            <span>Chưa ổn</span>
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 ring-1 ring-neutral-900/10">
                          <CheckCircle
                            size={14}
                            weight="fill"
                            style={{ color: C.sage }}
                          />
                          <span>
                            {submittedFeedback.type === "helpful"
                              ? "Đã ghi nhận đánh giá của bạn."
                              : submittedFeedback.flagged
                              ? `Đã ghi nhận "${submittedFeedback.reason}" để bộ phận kiểm tra rà soát lại.`
                              : `Đã ghi nhận góp ý: "${submittedFeedback.reason}".`}
                          </span>
                        </div>
                      )}

                      {/* Hộp chọn lý do khi bấm "Chưa ổn" */}
                      {!submittedFeedback && isDislikeOpen && (
                        <div className="flex flex-wrap items-center gap-2 rounded-md bg-white p-2.5 shadow-xs ring-1 ring-neutral-900/10">
                          <label
                            htmlFor={`csat-reason-${msg.id}`}
                            className="text-[11px] font-semibold text-neutral-700"
                          >
                            Vấn đề gặp phải:
                          </label>
                          <select
                            id={`csat-reason-${msg.id}`}
                            value={dislikeReason}
                            onChange={(e) => setDislikeReason(e.target.value)}
                            className="rounded-md border border-neutral-300 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-800 focus:border-primary focus:outline-none"
                          >
                            <option value="Sai số liệu">Sai số liệu</option>
                            <option value="Chưa đúng câu hỏi">Chưa đúng câu hỏi</option>
                            <option value="Khác">Khác</option>
                          </select>
                          <button
                            type="button"
                            disabled={submittingCsatMsgId === msg.id}
                            onClick={() => handleSubmitDislike(msg, msgIndex)}
                            className="rounded-md bg-primary px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-primary-600 disabled:opacity-50 cursor-pointer"
                          >
                            {submittingCsatMsgId === msg.id
                              ? "Đang gửi..."
                              : "Gửi góp ý"}
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Hiệu ứng đang xử lý câu trả lời */}
        {isThinking && (
          <div className="ch-msg relative z-10 flex w-full justify-start">
            <div className="flex max-w-[85%] items-end gap-2.5 sm:max-w-[75%]">
              <div
                className="mb-5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md text-white shadow-2xs"
                style={{ backgroundColor: C.primary }}
              >
                <Sparkle size={15} weight="fill" style={{ color: C.yellow }} />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2.5 rounded-lg rounded-bl-none bg-white px-3.5 py-2.5 text-xs text-neutral-700 shadow-2xs ring-1 ring-neutral-900/5">
                  <DotMatrix state="thinking" className="h-5 w-5 text-primary" />
                  <span className="font-medium">Đang xem dữ liệu tài khoản...</span>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* ======================================================== */}
      {/* 3. Vùng Nhập liệu (Composer)                             */}
      {/* ======================================================== */}
      <div className="relative z-10 flex-shrink-0 space-y-2 border-t border-neutral-200/80 bg-white p-3 md:px-5 md:py-3.5">
        {/* Thanh gợi ý nhanh khi đã có hội thoại */}
        {hasUserMessages && (
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-0.5">
            <span className="mr-1 hidden flex-shrink-0 text-[11px] font-bold uppercase tracking-wider text-neutral-500 sm:inline">
              Hỏi nhanh:
            </span>
            {QUICK_ACTIONS.map((item) => (
              <button
                key={item.shortLabel}
                type="button"
                onClick={() => handleSendMessage(item.prompt)}
                disabled={isThinking}
                className="inline-flex min-h-[30px] flex-shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-800 ring-1 ring-neutral-900/10 transition-colors hover:bg-secondary/70 disabled:opacity-50 cursor-pointer"
              >
                <span
                  className="inline-flex h-4 w-4 items-center justify-center rounded-xs"
                  style={{
                    backgroundColor: item.color,
                    color: iconColorOn(item.color),
                  }}
                >
                  {React.cloneElement(item.icon, { size: 11 })}
                </span>
                <span>{item.shortLabel}</span>
              </button>
            ))}
          </div>
        )}

        {/* Khung nhập tin nhắn */}
        <form
          onSubmit={handleFormSubmit}
          className="flex items-center gap-2 rounded-lg bg-neutral-50 p-1.5 pl-3.5 ring-1 ring-neutral-900/10 transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/40"
        >
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Nhập câu hỏi về số dư, chi tiêu hoặc khoản vay..."
            disabled={isThinking}
            className="flex-1 bg-transparent py-1.5 text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isThinking || !inputMessage.trim()}
            aria-label="Gửi tin nhắn"
            className="ch-btn flex h-9 w-10 flex-shrink-0 items-center justify-center rounded-md bg-primary text-white shadow-2xs transition-colors hover:bg-primary-600 focus:outline-none disabled:opacity-40 cursor-pointer"
          >
            <PaperPlaneRight size={17} weight="fill" />
          </button>
        </form>
      </div>
    </div>
  );
}