import { FC } from "react";
import { MoreVertical } from "lucide-react";

interface ParticipantCardProps {
  name: string;
  avatar: string;
  color: string;
}

const ParticipantCard: FC<ParticipantCardProps> = ({ name, avatar, color }) => {
  return (
    <div className="relative bg-white rounded-2xl p-4 flex flex-col items-center justify-center">
      {/* Menu Button */}
      <div className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-blue-100 rounded-full cursor-pointer">
        <MoreVertical className="w-4 h-4 text-gray-600" />
      </div>

      {/* Avatar */}
      <img src={avatar} alt={name} className="w-16 h-16 rounded-full mb-2" />

      {/* Name */}
      <span
        className="px-3 py-1 rounded-full text-white text-sm"
        style={{ backgroundColor: color }}
      >
        {name}
      </span>
    </div>
  );
};

export default ParticipantCard;
