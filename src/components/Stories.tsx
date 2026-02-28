import { ChevronRight } from 'lucide-react';

const stories = [
  { id: 1, name: 'ana.byrne', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80' },
  { id: 2, name: 'thesandfurra', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80' },
  { id: 3, name: 'petergonz...', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
  { id: 4, name: 'thiessand...', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
  { id: 5, name: 'jessica.s', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' },
  { id: 6, name: 'david_m', img: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=100&q=80' },
  { id: 7, name: 'sarah.j', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80' },
  { id: 8, name: 'mike.t', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80' },
  { id: 9, name: 'emily.w', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' },
];

export const Stories = ({ onClickStory }: { onClickStory?: (username: string) => void }) => {
  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Stories</h2>
        <button className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-black transition-colors">
          Watch all <ChevronRight size={16} />
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {stories.map((story) => (
          <div key={story.id} className="flex flex-col items-center gap-2 min-w-[80px] cursor-pointer group" onClick={() => onClickStory?.(story.name)}>
            <div className="w-20 h-20 rounded-full p-[3px] bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 group-hover:scale-105 transition-transform duration-200">
              <div className="w-full h-full rounded-full border-2 border-white overflow-hidden">
                <img 
                  src={story.img} 
                  alt={story.name} 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* <span className="text-xs font-medium text-gray-700">{story.name}</span> */}
          </div>
        ))}
      </div>
    </div>
  );
};
