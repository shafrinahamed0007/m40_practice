import Link from "next/link";

const UserPage = async () => {
  const users = await fetch("https://jsonplaceholder.typicode.com/users").then(
    (res) => res.json(),
  );
  return (
    <div>
      <h2 className="text-2xl font-bold text-blue-500">
        User are comming here
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {users.map((user) => (
            <div
              key={user?.id}
              className="card bg-primary text-primary-content "
            >
              <div className="card-body">
                <h2 className="card-title">Name: {user?.name}</h2>
                <h2 className="card-title">Call Me: {user?.username}</h2>
                <p>email: {user?.email}</p>
                <div className="card-actions justify-end">
                  <Link href={`/users/${user?.id}`}>
                    <button className="btn">See Details...</button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </h2>
    </div>
  );
};

export default UserPage;
