import ChatInterface from './components/ChatInterface';

export default function App() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-full h-screen md:h-[813px] md:max-w-[1327px] md:rounded-[32px] overflow-hidden">
        <ChatInterface />
      </div>
    </div>
  );
}