import { MessageCircle } from 'lucide-react';

export const MessagesPage = () => (
  <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
      <MessageCircle size={36} className="text-blue-500" />
    </div>
    <h1 className="text-2xl font-bold">Messages</h1>
    <p className="text-gray-500 max-w-sm">
      Toutes vos conversations privées avec les créatrices.
      La ChatSidebar s'ouvre automatiquement sur mobile.
    </p>
  </div>
);
