import React from 'react';

export const MessageList: React.FC = () => {
  return (
    <div className="flex-grow p-4 overflow-y-auto space-y-6">
      <div className="flex items-end gap-3">
        <div
          className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10 shrink-0"
          style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD_FeZ76zqelgZMs-M4Hv4vkwDUJ0d8XvM3Jq8Fb3LY70BSaRKWtCjkjdJZXp8726rNYb8sS0wtNIbaQLqp0-kNPfwEYUdw3XpcjX_pG42UYzdztRkhpjqj43uf_Az8BnNOGDKuZDuZYar88Q8lPYTGagHSZ9qtBTt5RBmiRQaFlXrdvWKKNnrT1BspleIAH79hzGTRCeiUv5l4XjddZzKWigyswVC2EnEb9fWB9obI2bpAvGVmu6lmHMxBOmhou0yTRKLnhTHov20G")'}}
        ></div>
        <div className="flex flex-1 flex-col gap-1 items-start">
          <p className="text-[#92a4c9] text-[13px] font-normal leading-normal max-w-[360px]">AI Assistant</p>
          <p className="text-base font-normal leading-normal flex max-w-full rounded-lg px-4 py-3 bg-[#232f48] text-white">Hello! How can I help you today? Our conversation will be visualized as a concept map.</p>
        </div>
      </div>
      <div className="flex items-end gap-3 flex-row-reverse">
        <div
          className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10 shrink-0"
          style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBlsHvxdl2bbZC89TaHJsgdKwJt6stm6lZPgZafa-h3mKnflSkuY3pqSB7hF23BiaYJG99AUXs1YbAVGJ-Sl_fz06hJEbZe4zvqzqm5KWTh_9WfTdDCmDyEZLfgvRCpLGOooVRXJCnhICjCRqoc6qYjC4M6dFUM1LhO1WnLN-hdR4gG-Cc5cEDbC09ccwYVcJjY6OsHys4tyTl6FiXdvhtRAvPwgNF7RsbtaD6cX9_fQqnLteqpZvGOaZeOjFKOLklPcSK1sxyF01sH")'}}
        ></div>
        <div className="flex flex-1 flex-col gap-1 items-end">
          <p className="text-[#92a4c9] text-[13px] font-normal leading-normal max-w-[360px]">You</p>
          <p className="text-base font-normal leading-normal flex max-w-full rounded-lg px-4 py-3 bg-primary text-white">Tell me about the key components of a modern web application.</p>
        </div>
      </div>
    </div>
  );
};
