"use client";

import { useParams } from "next/navigation";

export default function UserInfo() {
  const { username, postid } = useParams();

  return (
    <div className="flex justify-center items-center p-10">
      <h1 className="text-5xl font-semibold">
        User Name:
        <span className="font-normal italic px-5">{username}</span>
        {postid && (
          <>
            Post Id:
            <span className="font-normal italic px-5">{postid}</span>
          </>
        )}
      </h1>
    </div>
  );
}
