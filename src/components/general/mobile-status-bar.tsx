export function MobileStatusBar() {
    return (
      <div className="absolute top-0 left-0 right-0 h-10 bg-transparent text-black dark:text-white z-20 px-6 flex justify-between items-center">
        <div className="text-sm font-semibold">9:41</div>
        <div className="absolute left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-lg"></div>
        <div className="flex items-center gap-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.85a10 10 0 0 1 14 0"/><path d="M8.5 16.42a5 5 0 0 1 7 0"/></svg>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 18a2.33 2.33 0 0 1-2.3-2.3A2.33 2.33 0 0 1 17 13.4a2.33 2.33 0 0 1 2.3 2.3c0 1.25-1.02 2.3-2.3 2.3Z"/><path d="M15.85 14.15a6.5 6.5 0 0 0-8-8"/><path d="M11.23 18.77a6.5 6.5 0 0 1-8-8"/></svg>
          <div className="w-6 h-3 border-2 border-black dark:border-white rounded-sm flex items-center p-px">
            <div className="w-full h-full bg-black dark:bg-white rounded-xs"></div>
          </div>
        </div>
      </div>
    );
  }
  