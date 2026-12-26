import { ConfirmButton } from "@/components/admin/confirm-button";
import { requireAdmin } from "@/lib/auth";
import type { Message } from "@/lib/types";
import { deleteMessage, setMessageRead } from "../actions";

const when = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dhaka" });

export default async function MessagesPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("messages")
    .select("id,name,email,topic,body,read_at,created_at")
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) throw new Error(`Could not load messages: ${error.message}`);
  const messages = data as Message[];

  return (
    <>
      <h1 className="display-sm text-4xl">Messages</h1>
      {messages.length === 0 ? (
        <p className="mt-6 text-lg text-muted">No messages yet. Anything sent from the contact form shows up here.</p>
      ) : (
        <ul className="mt-8 grid gap-4">
          {messages.map((message) => (
            <li key={message.id} className={`rounded-xl border bg-raised p-5 sm:p-6 ${message.read_at ? "border-line" : "border-accent"}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h2 className="text-lg font-bold">
                  {message.name}
                  {!message.read_at && <span className="ml-2.5 rounded-md bg-orange px-2 py-0.5 text-sm font-semibold text-on-accent">New</span>}
                </h2>
                <time dateTime={message.created_at} className="text-sm text-muted">{when.format(new Date(message.created_at))}</time>
              </div>
              <p className="text-muted">{message.topic}</p>
              <p className="mt-4 max-w-[46rem] whitespace-pre-wrap break-words">{message.body}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a className="btn btn-primary !min-h-11 !py-2" href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.topic}`)}`}>
                  Reply to {message.email}
                </a>
                <form action={setMessageRead.bind(null, message.id, !message.read_at)}>
                  <button type="submit" className="min-h-11 rounded-lg px-3 font-medium hover:bg-current/10">
                    {message.read_at ? "Mark as new" : "Mark as read"}
                  </button>
                </form>
                <ConfirmButton action={deleteMessage.bind(null, message.id)} question={`Delete the message from ${message.name}? This cannot be undone.`}>
                  Delete
                </ConfirmButton>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
