import React, { useState, useRef, useEffect } from "react";
import { FaPaperPlane, FaBars, FaPlus } from "react-icons/fa";
import {
  configureStore,
  createSlice,
  type PayloadAction,
  createAsyncThunk,
} from "@reduxjs/toolkit";
import { Provider, useSelector, useDispatch } from "react-redux";

export interface Message {
  id: string;
  sender: "user" | "ai";
  message: string;
  timestamp: number;
}

export interface Chat {
  id: string;
  title: string;
  date: string;
  messages: Message[];
}

interface ChatState {
  messages: Message[];
  currentChatId: string | null;
  chatHistory: Chat[];
  loading: boolean;
  error: string | null;
}

const generateId = (): string =>
  `msg_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

export const fetchChats = createAsyncThunk<Chat[]>(
  "chat/fetchChats",
  async (_, thunkAPI) => {
    try {
      const res = await fetch("http://localhost:5000/api/chats");
      if (!res.ok) throw new Error("Failed to fetch chats");
      return await res.json();
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

const initialState: ChatState = {
  messages: [],
  currentChatId: null,
  chatHistory: [],
  loading: false,
  error: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<Message>) => {
      if (state.currentChatId) {
        const chat = state.chatHistory.find((c) => c.id === state.currentChatId);
        if (chat) {
          chat.messages.push(action.payload);
          state.messages = [...chat.messages];
        }
      }
    },
    createNewChat: (state) => {
      const newChat: Chat = {
        id: `chat_${Date.now()}`,
        title: `New Chat ${state.chatHistory.length + 1}`,
        date: new Date().toISOString().split("T")[0],
        messages: [],
      };
      state.chatHistory.unshift(newChat);
      state.currentChatId = newChat.id;
      state.messages = [];
    },
    loadChat: (state, action: PayloadAction<string>) => {
      const chat = state.chatHistory.find((c) => c.id === action.payload);
      if (chat) {
        state.currentChatId = chat.id;
        state.messages = [...chat.messages];
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchChats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchChats.fulfilled, (state, action) => {
        state.loading = false;
        state.chatHistory = action.payload;
      })
      .addCase(fetchChats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { addMessage, createNewChat, loadChat } = chatSlice.actions;

const store = configureStore({
  reducer: { chat: chatSlice.reducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

const ChatPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { messages, currentChatId, chatHistory, loading, error } = useSelector(
    (state: RootState) => state.chat
  );

  const [input, setInput] = useState("");
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    dispatch(fetchChats());
  }, [dispatch]);

  const handleSend = () => {
    if (!input.trim() || !currentChatId) return;
    const userMsg: Message = {
      id: generateId(),
      sender: "user",
      message: input,
      timestamp: Date.now(),
    };
    dispatch(addMessage(userMsg));
    setInput("");

    setTimeout(() => {
      const aiMsg: Message = {
        id: generateId(),
        sender: "ai",
        message: `I got your message: ${input}`,
        timestamp: Date.now(),
      };
      dispatch(addMessage(aiMsg));
    }, 800);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <aside
        className={`fixed top-0 right-0 w-64 h-full bg-white border-l border-gray-200 p-4 overflow-y-auto transform transition-transform duration-300 ease-in-out z-20 ${
          isHistoryOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          onClick={() => dispatch(createNewChat())}
          className="w-full mb-4 bg-[#0D9165] text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2"
        >
          <FaPlus /> New Chat
        </button>
        <h3 className="text-sm font-semibold text-gray-500 mb-2">Chats</h3>

        {loading && <p>Loading chats...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {chatHistory.map((chat) => (
          <div
            key={chat.id} 
            onClick={() => {
              dispatch(loadChat(chat.id));
              setIsHistoryOpen(false);
            }}
            className={`p-2 rounded-lg cursor-pointer mb-2 ${
              currentChatId === chat.id
                ? "bg-green-100 border-l-4 border-[#0D9165]"
                : "hover:bg-gray-100"
            }`}
          >
            <div className="font-medium text-gray-800">{chat.title}</div>
            <div className="text-xs text-gray-500">{chat.date}</div>
          </div>
        ))}
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b p-4 flex items-center justify-between">
          <button
            onClick={() => setIsHistoryOpen(!isHistoryOpen)}
            className="p-2 rounded hover:bg-gray-100"
          >
            <FaBars />
          </button>
          <h1 className="font-bold text-lg">AI Chat</h1>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">
          {messages.length === 0 ? (
            <p className="text-gray-500 text-center">No messages yet.</p>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                } mb-2`}
              >
                <div
                  className={`px-4 py-2 rounded-2xl ${
                    msg.sender === "user"
                      ? "bg-[#0D9165] text-white rounded-br-none"
                      : "bg-gray-200 text-gray-900 rounded-bl-none"
                  }`}
                >
                  {msg.message}
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </main>

        <footer className="p-4 border-t flex gap-2">
          <input
            className="flex-1 border rounded-full px-4 py-2 focus:outline-[#0D9165]"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type a message..."
          />
          <button
            onClick={handleSend}
            className="bg-[#0D9165] text-white px-4 py-2 rounded-full"
          >
            <FaPaperPlane />
          </button>
        </footer>
      </div>
    </div>
  );
};

const ChatPageWithProvider: React.FC = () => (
  <Provider store={store}>
    <ChatPage />
  </Provider>
);

export default ChatPageWithProvider;
