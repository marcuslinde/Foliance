"use client";

import UserItem from "./UserItem";

export default function Sidebar() {
  return (
    <div className="flex flex-col w-[300px] min-w-[300px] border-r min-h-screen">
      {/*profile section*/}
      <div className="border-b p-4">
        <UserItem />
      </div>

      {/*menu*/}
      <div className="flex flex-col grow p-4">
        <div className="grow">
          <div>Navigation</div>
          <div>Settings</div>
        </div>
      </div>

      {/*logout/in*/}
      <div className="border-t p-4">Logout</div>
    </div>
  );
}
