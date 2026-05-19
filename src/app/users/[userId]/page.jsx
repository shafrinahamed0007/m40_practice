const UserDetailPage = async ({ params }) => {
  const users = await fetch("https://jsonplaceholder.typicode.com/users").then(
    (res) => res.json(),
  );
  const { userId } = await params;
  //   console.log("User ID: ", userId);
  const user = users.find((user) => user.id == userId);
  return (
    <div>
      <h2 className="text-2xl font-bold text-green-500 w-9/12">
        <div className="card bg-primary text-primary-content ">
          <div className="card-body">
            <div className="flex justify-between">
              <h2 className="card-title">Name: {user?.name}</h2>
              <h2 className="card-title">Call me: {user?.username}</h2>
            </div>
            <div className="flex justify-between">
              <p>email: {user?.email}</p>
              <p>Phone Number: {user?.phone}</p>
            </div>
            <div className="flex justify-between p-2">
              <div>
                <p>Address:</p>
                <p>Street: {user?.address?.street}</p>
                <p>suite: {user?.address?.suite}</p>
                <p>city: {user?.address?.city}</p>
                <p>zip-code: {user?.address?.zipcode}</p>
              </div>
              <div>
                <p>Company:</p>
                <p>Name: {user?.company?.name}</p>
                <p>Catch Pharase: {user?.company?.catchPhrase}</p>
                <p>BS: {user?.company?.bs}</p>
              </div>
            </div>
          </div>
        </div>
      </h2>
    </div>
  );
};

export default UserDetailPage;
