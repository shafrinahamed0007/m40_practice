const BlogDetailPage = async ({ params }) => {
  const blogs = [
    {
      id: 1,
      title: "The Art of Scalable Code",
      slug: "art-of-scalable-code",
      author: "Alex Mercer",
      published_date: "2026-05-15",
      tags: ["Programming", "Architecture", "Clean Code"],
      summary:
        "Writing code that works is easy; writing code that survives a 10x traffic spike is an art form. Here is how to build for the long haul.",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...",
    },
    {
      id: 2,
      title: "Why Your Team Needs Design Tokens",
      slug: "why-your-team-needs-design-tokens",
      author: "Sarah Chen",
      published_date: "2026-05-10",
      tags: ["Design Systems", "UI/UX", "Frontend"],
      summary:
        "Bridge the gap between design and development by scaling your UI components with design tokens.",
      content:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum...",
    },
    {
      id: 3,
      title: "A Pragmatic Guide to Async Rust",
      slug: "pragmatic-guide-async-rust",
      author: "Marcus Vance",
      published_date: "2026-04-28",
      tags: ["Rust", "Backend", "Asynchronous"],
      summary:
        "Demystifying Futures, Poll execution, and async runtimes without losing your mind.",
      content:
        "Sunt in culpa qui officia deserunt mollit anim id est laborum. Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...",
    },
    {
      id: 4,
      title: "The Hidden Costs of Microservices",
      slug: "hidden-costs-of-microservices",
      author: "Elena Rostova",
      published_date: "2026-04-12",
      tags: ["DevOps", "Cloud", "Microservices"],
      summary:
        "Before you break up your monolith, let's talk about network latency, distributed tracing, and the tax your team will pay.",
      content:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur...",
    },
  ];
  const { blogId } = await params;
  //   console.log("Params ID: ", blogId);
  const blog = blogs.find((blog) => blog.id == blogId);
  return (
    <div key={blog?.id} className="card card-border bg-base-100 ">
      <div className="card-body">
        <h2 className="card-title">{blog?.title}</h2>
        <p className="text-gray-600">{blog?.tags?.join(", ")}</p>
        <p>{blog?.summary}</p>
        <p>{blog?.sucontentmmary}</p>
      </div>
      <div className="card-body grid grid-cols-2 justify-between">
        <div>Author: {blog?.author}</div>
        <div>Published: {blog?.published_date}</div>
      </div>
    </div>
  );
};

export default BlogDetailPage;
