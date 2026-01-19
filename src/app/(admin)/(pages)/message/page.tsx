"use client";

import { SendIcon } from "@/assets/icons";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import { useState } from "react";

export default function Message() {
  const outlets = [
    { id: "o1", name: "Outlet 1 - SG Highway" },
    { id: "o2", name: "Outlet 2 - Maninagar" },
    { id: "o3", name: "Outlet 3 - Chandkheda" },
  ];

  const [activeOutlet, setActiveOutlet] = useState(outlets[0].id);
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState<Record<string, any[]>>({
    o1: [],
    o2: [],
    o3: [],
  });

  const sendMessage = () => {
    if (!message.trim()) return;

    setChats((prev) => ({
      ...prev,
      [activeOutlet]: [
        ...prev[activeOutlet],
        { sender: "me", text: message, time: new Date().toISOString(), },
        
      ],
    }));

    setMessage("");
  };

  function getRelativeTime(time?: string) {
  if (!time) return "";

  const diffMs = Date.now() - new Date(time).getTime();
  const diffMin = Math.floor(diffMs / 60000);

  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}m`;

  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h`;

  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay}d`;
}


  return (
  <div>
    <PageBreadcrumb pageTitle="Chat" />

    <div className="mt-4 grid min-h-[75vh] grid-cols-12 rounded-2xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-white/[0.03]">

      {/* LEFT SIDEBAR */}
      <div className="col-span-12 md:col-span-3 border-r border-gray-200 dark:border-gray-700 rounded-l-xl">

        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-gray-200 dark:border-gray-700">
          <div className="h-10 w-10 rounded-full bg-gray-200" />
          <div>
            <p className="text-sm font-semibold text-gray-800 dark:text-white">
              Outlet Chat
            </p>
            <p className="text-xs text-gray-500">
              Manage conversations
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="p-3">
          <input
            placeholder="Search"
            className="w-full rounded-full border border-gray-200 px-4 py-2 text-sm focus:outline-1 focus:outline-brand-500 dark:border-gray-700 dark:text-white"
          />
        </div>

        {/* Chat List */}
        <div className="h-[calc(75vh-140px)] overflow-y-auto">
          {outlets.map((o, ) => (
            <button
              key={o.id}
              onClick={() => setActiveOutlet(o.id)}
              className={`w-full px-4 py-3 text-left transition rounded-lg ${
                activeOutlet === o.id
                  ? "bg-gray-100 dark:bg-white/10"
                  : "hover:bg-gray-50 dark:hover:bg-white/5"
              }`}
            >
              <div className="flex items-start gap-3">
                {/* Avatar */}
                <div className="h-10 w-10 rounded-full bg-gray-300 flex-shrink-0" />
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p
                      className={`text-sm font-medium truncate ${
                        activeOutlet === o.id
                          ? "text-black dark:text-white"
                          : "text-gray-500 dark:text-gray-200"
                      }`}
                    >
                      {o.name}
                    </p>
                    <span className="text-[10px] text-gray-400 ml-2">
                      {getRelativeTime(
                        chats[o.id]?.[chats[o.id].length - 1]?.time
                      )}
                    </span>
                  </div>
                  <p
                    className={`text-xs truncate mt-0.5 ${
                      activeOutlet === o.id
                        ? "text-gray-700 dark:text-gray-300"
                        : "text-gray-400 dark:text-gray-400"
                    }`}
                  >
                    Lorem ipsum dolor sit amet
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT CHAT PANEL */}
      <div className="col-span-12 md:col-span-9 flex flex-col rounded-r-xl">

        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <p className="text-sm font-semibold text-gray-800 dark:text-white">
            {outlets.find(o => o.id === activeOutlet)?.name}
          </p>
          <p className="text-xs text-gray-500">Online</p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">

          {/* Date Divider */}
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span className="flex-1 h-px bg-gray-300 dark:bg-gray-700" />
            Today
            <span className="flex-1 h-px bg-gray-300 dark:bg-gray-700" />
          </div>

          {chats[activeOutlet]?.map((msg, i) => (
            <div
              key={i}
              className={`flex items-start gap-2 ${
                msg.sender === "me" ? "justify-end" : "justify-start"
              }`}
            >
              {/* Avatar (Left) */}
              {msg.sender !== "me" && (
                <div className="h-8 w-8 rounded-full bg-yellow-400 flex-shrink-0" />
              )}

              {/* Message Bubble */}
              <div className="max-w-[65%]">
                <div
                  className={`rounded-xl px-4 py-1.5 text-sm leading-relaxed ${
                    msg.sender === "me"
                      ? "bg-gray-100 text-gray-700"
                      : "border border-brand-500 text-gray-800"
                  }`}
                >
                  {msg.text}
                </div>

                {/* Time */}
                <div
                  className={`mt-1 text-[10px] text-gray-400 ${
                    msg.sender === "me" ? "text-right" : "text-left"
                  }`}
                >
                  {msg.time}
                </div>
              </div>

              {/* Avatar (Right) */}
              {msg.sender === "me" && (
                <div className="h-8 w-8 rounded-full bg-red-500 flex-shrink-0" />
              )}
            </div>
          ))}

          {chats[activeOutlet]?.length === 0 && (
            <p className="text-center text-sm text-gray-400 mt-10">
              Start conversation with this outlet
            </p>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center gap-3">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Write a message..."
            className="flex-1 rounded-full border border-gray-300 px-4 py-2 focus:outline-1 focus:outline-brand-500 text-sm dark:border-gray-700 dark:text-white"
          />
          <button
            onClick={sendMessage}
            className="h-10 w-10 flex items-center justify-center rounded-full bg-brand-500 text-white hover:opacity-90"
          >
            <SendIcon />
          </button>
        </div>
      </div>
    </div>
  </div>
);

}
