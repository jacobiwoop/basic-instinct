import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Video } from 'lucide-react';

export const LivePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  return (
    <div className="-mx-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-black px-8 py-4 transition-colors"
      >
        <ArrowLeft size={18} /> Retour
      </button>

      <div className="flex flex-col items-center justify-center py-24 gap-4 text-center px-8">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
          <Video size={36} className="text-red-500" />
        </div>
        <h1 className="text-2xl font-bold">Page Live #{id}</h1>
        <p className="text-gray-500 max-w-sm">
          Le player vidéo, le chat de la room et les contrôles du live seront ici.
        </p>
        <span className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold">
          <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
          EN LIVE
        </span>
      </div>
    </div>
  );
};
