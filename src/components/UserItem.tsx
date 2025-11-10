"use client";
export default function UserItem() {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="avatar rounded-full min-h-10 min-w-10 bg-emerald-500 text-white text-sm font-bold flex items-center justify-center">
        <p>ML</p>
      </div>
      <div className="grow">
        <p className="text-[16px] font-bold">Marcus Linde</p>
        <p className="truncate text-[12px] text-slate-500">
          marcus.h.linde@gmail.com
        </p>
      </div>
    </div>
  );
}
