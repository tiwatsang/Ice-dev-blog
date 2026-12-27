import { Link } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import { useBlog } from "../../context/BlogContext";

function AdminNotificationPage() {
  const { articles } = useBlog();
  const targetPostId = articles[0]?.id || 1;

  const notifications = [
    {
      id: 1,
      user: "Jacob Jones",
      action:
        "commented on your article: The Fascinating World of Cats: Why We Love Our Furry Friends",
      comment:
        "“I loved this article! It really explains why my cat is so independent yet loving. The purring section was super interesting.”",
      time: "4 hours ago",
      avatar:
        "https://cloudinary.com",
      postId: targetPostId,
    },
    {
      id: 2,
      user: "Jacob Jones",
      action:
        "liked your article: The Fascinating World of Cats: Why We Love Our Furry Friends",
      comment: null,
      time: "4 hours ago",
      avatar:
        "https://cloudinary.com",
      postId: targetPostId,
    },
  ];

  return (
    <AdminLayout>
      <header className="px-6 md:px-10 py-6 border-b border-[#EFEEEB]">
        <h1 className="text-xl md:text-2xl font-bold text-[#26231E]">
          Notification
        </h1>
      </header>

      <div className="p-6 md:p-10 max-w-4xl divide-y divide-[#EFEEEB]">
        {notifications.map((item) => (
          <div
            key={item.id}
            className="py-6 first:pt-0 flex justify-between items-start gap-4"
          >
            <div className="flex items-start gap-4">
              <img
                src={item.avatar}
                alt={item.user}
                className="w-11 h-11 rounded-full object-cover flex-shrink-0"
              />
              <div className="space-y-1.5 text-sm">
                <p className="text-[#43403B]">
                  <span className="font-bold text-[#26231E]">{item.user}</span>{" "}
                  {item.action}
                </p>
                {item.comment && (
                  <p className="text-[#43403B]">{item.comment}</p>
                )}
                <p className="text-xs text-[#F26419]">{item.time}</p>
              </div>
            </div>

            <Link
              to={`/post/${item.postId}`}
              className="text-sm font-semibold text-[#26231E] underline hover:opacity-75 flex-shrink-0"
            >
              View
            </Link>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}

export default AdminNotificationPage;
