import { useState } from "react";

export default function ProfileTabs() {
  const [activeTab, setActiveTab] = useState("about");

  const tabs = [
    { id: "about", label: "About Me" },
    { id: "exp", label: "Experiences" },
    { id: "rec", label: "Recommended" },
  ];

  const content = {
    about: ` Hello i'm Parul Bhardwaj your Passionate software developer skilled in building efficient, scalable, and user-focused applications, constantly learning and exploring new technologies.

I was born and raised in Faridabad , & have been living in Ballabgarh for the past 10 years...`,
    exp: `A passionate fresher in software development, with solid programming skills and a strong willingness to learn, adapt, and contribute to meaningful projects...`,
    rec: ` Parul  is a highly dedicated professional with a strong work ethic, consistently delivering excellent results and exceeding expectations.`,
  };

  return (
    <div className="bg-card rounded-2xl p-6 shadow-soft w-[500px]">
      <div className="flex bg-[#111] rounded-full overflow-hidden mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 font-medium transition ${
              activeTab === tab.id
                ? "bg-accent text-white"
                : "text-gray-400 hover:bg-[#1b1b1b]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="text-sm h-40 overflow-y-auto scrollbar-hide leading-relaxed">
        {content[activeTab]}
      </div>
    </div>
  );
}
