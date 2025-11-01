import React from 'react';

export const MessageInput: React.FC = () => {
  return (
    <div className="flex items-center px-4 py-3 gap-3 border-t border-gray-200 dark:border-gray-800">
      <div
        className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 shrink-0"
        style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCBZykcAUIqgt3azXdft3WNYE0B58k213dhLcIyQRLQq5YjnNGymlB6_SBkQkcCCZDauqEohr8qkyWJaOCnZlEpu7LX6tzEC_Ctq1ZCuBA0D4_NgjApgS2vmzkgLuhF2G3uBNrd0S-us_Fm3RjXwccFtnlaY6SHL6s_kHpoFWJ1QeWf4PT6Lz_9qlI2LqRKt9qw2sgYN3vy56k8QLHTG-v8PVfwTZskpjBS_Yi-OQ8p6jcfOB4nnm5ECPJv9L4ZANPsbMHUaTbOiqjp")'}}
      ></div>
      <label className="flex flex-col min-w-40 h-12 flex-1">
        <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
          <input
            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#232f48] focus:border-none h-full placeholder:text-[#92a4c9] px-4 rounded-r-none border-r-0 pr-2 text-base font-normal leading-normal"
            placeholder="Type your message here..."
          />
          <div className="flex border-none bg-[#232f48] items-center justify-center pr-2 rounded-r-lg border-l-0">
            <button className="flex items-center justify-center p-1.5 text-primary hover:bg-white/10 rounded-full transition-colors">
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
        </div>
      </label>
    </div>
  );
};
