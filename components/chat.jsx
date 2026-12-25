"use client";

import { useState } from "react";

import {
  MessageSquare,
  Users,
  Compass,
  Bell,
  UserRound,
  Settings,
  Search,
  Video,
  Phone,
  UserPlus,
  MoreHorizontal,
  Paperclip,
  Smile,
  Gift,
  Send,
  ChevronLeft,
  Sun,
  Moon,
  CheckCheck,
  Pin,
  Globe,
  LogOut,
} from "lucide-react";

//Static data
const conversations = [
  {
    id: 1,
    name: "Development Team",
    message: "Ahmed: Great update! 🚀",
    time: "2:45 PM",
    unread: 5,
    type: "group",
    initials: "</>",
    color: "bg-blue-600",
  },
  {
    id: 2,
    name: "Sara Khan",
    message: "See you tomorrow!",
    time: "1:32 PM",
    unread: 1,
    type: "direct",
    initials: "SK",
    color: "bg-pink-500",
  },
  {
    id: 3,
    name: "Python Learners",
    message: "You: Great resource!",
    time: "12:20 PM",
    unread: 0,
    type: "group",
    initials: "Py",
    color: "bg-yellow-500",
  },
  {
    id: 4,
    name: "Family Group",
    message: "Abbu: Call me later",
    time: "Yesterday",
    unread: 2,
    type: "group",
    initials: "FG",
    color: "bg-orange-500",
  },
  {
    id: 5,
    name: "Ali Raza",
    message: "Thanks!",
    time: "Saturday",
    unread: 0,
    type: "direct",
    initials: "AR",
    color: "bg-emerald-600",
  },
  {
    id: 6,
    name: "Design Team",
    message: "You: Updated the mockups",
    time: "Yesterday",
    unread: 0,
    type: "group",
    initials: "</>",
    color: "bg-indigo-600",
  },
  {
    id: 7,
    name: "Tech Community",
    message: "Welcome to the group!",
    time: "Friday",
    unread: 0,
    type: "group",
    initials: "TC",
    color: "bg-violet-600",
  },
];

//Avatar component
function Avatar({ initials, color, size = "md" }) {
  const sizes = {
    sm: "h-9 w-9 text-xs",
    md: "h-11 w-11 text-sm",
    lg: "h-14 w-14 text-lg",
  };

  return (
    <div
      className={`${sizes[size]} ${color} flex shrink-0 items-center justify-center rounded-full font-bold text-white`}
    >
      {initials}
    </div>
  );
}

//Left side bar
function Sidebar() {
  const navigation = [
    { label: "Chats", icon: MessageSquare },
    { label: "Groups", icon: Users },
    { label: "Discover", icon: Compass },
    { label: "Notifications", icon: Bell },
    { label: "Profile", icon: UserRound },
    { label: "Settings", icon: Settings },
  ];

  return (
    <aside className="hidden flex-col border-r border-slate-200 bg-white lg:flex">
      <div className="flex h-[88px] items-center gap-3 border-b border-slate-100 px-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600">
          <MessageSquare className="h-5 w-5 text-white" />
        </div>

        <h1 className="text-xl font-bold tracking-tight text-slate-900">
          Chatty
        </h1>
      </div>

      <nav className="flex-1 space-y-2 px-3 py-5">
        {navigation.map((item, index) => {
          const Icon = item.icon;
          const active = index === 0;

          return (
            <button
              key={item.label}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                active
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Icon size={20} />

              <span>{item.label}</span>

              {item.label === "Chats" && (
                <span className="ml-auto rounded-full bg-blue-600 px-2 py-0.5 text-xs text-white">
                  12
                </span>
              )}

              {item.label === "Notifications" && (
                <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">
                  3
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-slate-100 p-4">
        <div className="mb-5 flex items-center justify-between rounded-full bg-slate-100 p-2">
          <button className="rounded-full bg-white p-2 shadow-sm">
            <Sun size={17} />
          </button>

          <button className="p-2 text-slate-500">
            <Moon size={17} />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <Avatar initials="MA" color="bg-slate-700" />

          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-900">Mehtab Ali</p>
            <p className="text-xs text-emerald-600">● Online</p>
          </div>

          <MoreHorizontal size={20} />
        </div>
      </div>
    </aside>
  );
}

function ConversationList({ activeChat, onSelect, showChat }) {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const filteredConversations = conversations.filter((chat) => {
    const matchSearch = chat.name.toLowerCase().includes(search.toLowerCase());

    const matchesTab =
      activeTab === "All" ||
      (activeTab === "Direct" && chat.type === "direct") ||
      (activeTab === "Groups" && chat.type === "group");

    return matchSearch && matchesTab;
  });

  return (
    <section
      className={`min-h-0 flex-col border-r border-slate-200 bg-white ${
        showChat ? "hidden lg:flex" : "flex"
      }`}
    >
      <div className="border-b border-slate-100 p-4">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={19}
          />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search chats..."
            className="w-full rounded-full bg-slate-100 py-3 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <div className="mt-5 flex gap-7 border-b border-slate-100">
          {["All", "Direct", "Groups"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-semibold ${
                activeTab === tab
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-slate-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-2">
        {filteredConversations.map((chat) => (
          <button
            key={chat.id}
            onClick={() => onSelect(chat)}
            className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition hover:bg-slate-50 ${
              activeChat.id === chat.id ? "bg-blue-50" : ""
            }`}
          >
            <Avatar initials={chat.initials} color={chat.color} size="md" />

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="truncate text-sm font-bold text-slate-900">
                  {chat.name}
                </h3>

                <span className="shrink-0 text-[11px] text-slate-500">
                  {chat.time}
                </span>
              </div>

              <p className="mt-1 truncate text-xs text-slate-500">
                {chat.message}
              </p>
            </div>

            {chat.unread > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-semibold text-white">
                {chat.unread}
              </span>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}

// 3. Main chat window
function ChatWindow({ activeChat, onBack }) {
  return (
    <section className="flex min-h-0 min-w-0 flex-col bg-white">
      {/* Chat header */}
      <header className="flex h-[88px] shrink-0 items-center justify-between border-b border-slate-200 px-4 md:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <button
            onClick={onBack}
            className="rounded-full p-2 hover:bg-slate-100 lg:hidden"
          >
            <ChevronLeft size={22} />
          </button>

          <Avatar
            initials={activeChat.initials}
            color={activeChat.color}
            size="md"
          />

          <div className="min-w-0">
            <h2 className="truncate text-base font-bold text-slate-900">
              {activeChat.name}
            </h2>

            <p className="text-xs text-slate-500">
              {activeChat.type === "group"
                ? "24 members • Public Group"
                : "Online"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 text-slate-600">
          <button className="hidden rounded-full p-2 hover:bg-slate-100 sm:block">
            <Search size={20} />
          </button>

          <button className="rounded-full p-2 hover:bg-slate-100">
            <Video size={20} />
          </button>

          <button className="hidden rounded-full p-2 hover:bg-slate-100 sm:block">
            <Phone size={20} />
          </button>

          <button className="hidden rounded-full p-2 hover:bg-slate-100 sm:block">
            <UserPlus size={20} />
          </button>

          <button className="rounded-full p-2 hover:bg-slate-100">
            <MoreHorizontal size={20} />
          </button>
        </div>
      </header>

      {/* Message history */}
      <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-4 md:p-6">
        <div className="flex items-start gap-3">
          <Avatar initials="AR" color="bg-slate-700" size="sm" />

          <div className="max-w-[85%]">
            <p className="mb-2 text-xs font-semibold text-slate-700">
              Ahmed Raza
            </p>

            <div className="rounded-2xl rounded-tl-sm bg-slate-100 p-3">
              <p className="text-sm text-slate-800">
                The new update looks amazing!
              </p>
            </div>

            <p className="mt-1 text-[10px] text-slate-400">2:40 PM</p>
          </div>
        </div>

        <div className="ml-12 max-w-[300px] overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          <div className="flex h-36 items-center justify-center bg-gradient-to-br from-slate-200 to-blue-100">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-700">{"</>"}</div>
              <p className="mt-2 text-xs text-slate-600">Project update.png</p>
            </div>
          </div>
          <p className="p-2 text-right text-[10px] text-slate-400">2:41 PM</p>
        </div>

        <div className="flex justify-end">
          <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-blue-600 p-3 text-white">
            <p className="text-sm">Great work team! 🚀</p>

            <div className="mt-2 flex items-center justify-end gap-2">
              <span className="text-[10px] text-blue-100">2:42 PM</span>
              <CheckCheck size={15} />
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Avatar initials="SK" color="bg-pink-500" size="sm" />

          <div className="max-w-[85%]">
            <p className="mb-2 text-xs font-semibold text-slate-700">
              Sara Khan
            </p>

            <div className="rounded-2xl rounded-tl-sm bg-slate-100 p-3">
              <p className="text-sm text-slate-800">
                Perfect! Let's deploy it this weekend.
              </p>
            </div>

            <p className="mt-1 text-[10px] text-slate-400">2:44 PM</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="rounded-full bg-slate-100 px-3 py-2">•••</span>
          Ahmed is typing...
        </div>
      </div>

      {/* Message input */}
      <div className="shrink-0 border-t border-slate-200 p-3 md:p-4">
        <div className="flex items-center gap-2 rounded-2xl border border-slate-200 p-2 shadow-sm">
          <button className="p-2 text-slate-500 hover:text-blue-600">
            <Paperclip size={21} />
          </button>

          <input
            placeholder="Type a message..."
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          />

          <button className="hidden p-2 text-slate-500 hover:text-blue-600 sm:block">
            <Smile size={21} />
          </button>

          <button className="hidden p-2 text-slate-500 hover:text-blue-600 sm:block">
            <Gift size={21} />
          </button>

          <button className="rounded-xl bg-blue-600 p-3 text-white hover:bg-blue-700">
            <Send size={19} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default function Chat() {
  const [activeChat, setActiveChat] = useState(conversations[0]);
  const [showChat, setShowChat] = useState(false);

  function handleSelectChat(chat) {
    setActiveChat(chat);
    setShowChat(true);
  }
  return (
    <main className="h-screen overflow-hidden bg-slate-100 p-0 md:p-3">
      <div className="grid h-full min-h-0 grid-cols-1 overflow-hidden bg-white md:rounded-2xl md:border md:border-slate-200 md:shadow-xl lg:grid-cols-[220px_290px_minmax(0,1fr)] xl:grid-cols-[220px_290px_minmax(0,1fr)_300px]">
        <Sidebar />

        <ConversationList
          activeChat={activeChat}
          onSelect={handleSelectChat}
          showChat={showChat}
        />

        <div
          className={
            showChat
              ? "flex min-h-0 flex-col"
              : "hidden lg:flex lg:min-h-0 lg:flex-col"
          }
        >
          <ChatWindow
            activeChat={activeChat}
            onBack={() => setShowChat(false)}
          />
        </div>
      </div>
    </main>
  );
}
