import Image from "next/image";

const user = {
  name: "El-anrif SB",
  poste: "Software Engineer",
  email: "el-anrif.sb@hotmail.com",
  imageUrl:
    "https://fastly.picsum.photos/id/41/1280/805.jpg?hmac=W9CWeYdlZisqEfhjuODl83T3lCXAqjUZrOe9iMFPYmI",
  imageSize: 100,
};

export default function Profile() {
  return (
    <>
      <div className="border border-purple-600 bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
        <Image
          className="avatar rounded-full w-20 h-20 border border-gray-300"
          src={user.imageUrl}
          alt={"Photo de " + user.name}
          width={user.imageSize}
          height={user.imageSize}
          />
          <div>
            <h1>{user.name}</h1>
            <p className="text-gray-500">{user.poste}</p>
            <p className="text-gray-500">{user.email}</p>
          </div>
      </div>
    </>
  );
}
